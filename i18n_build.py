"""Переводы игры: `python3 i18n_build.py --strings` — все русские строки игры в i18n/ru.json (шаблон для переводчиков);
`python3 i18n_build.py` — словари i18n/<код>.json вшить в i18n.js (между /*DICT*/ и /*END*/) и проверить, что переведено всё.
Ключ — русский текст как в коде (для data-t — innerHTML элемента). __minutes — формы «N минут без сбоев» по числу
(английский и хинди: [одна, много]; арабский: [1, 2, 3–10, 11+]; без форм — одна строка)."""
import json
import os
import re
import sys

HERE = os.path.dirname(os.path.abspath(__file__))
CYR = re.compile("[А-Яа-яЁё]")


def _no_comments(js: str) -> str:
    return re.sub(r"(^|[^:'\"\\])//[^\n]*", r"\1", re.sub(r"/\*.*?\*/", "", js, flags=re.S))


def keys() -> list[dict]:
    out, seen = [], set()

    def add(k, where):
        if k and CYR.search(k) and k not in seen:
            seen.add(k)
            out.append({"key": k, "where": where})

    for f in ("content.js", "world.js"):
        js = _no_comments(open(os.path.join(HERE, f), encoding="utf-8").read())
        for m in re.finditer(r"'((?:[^'\\]|\\.)*)'", js):
            add(m.group(1), f)
    html = open(os.path.join(HERE, "index.html"), encoding="utf-8").read()
    body = html.split("<script>", 1)[0]
    add(re.search(r"<title>(.*?)</title>", html).group(1), "index.html: заголовок вкладки")
    for m in re.finditer(r"<([a-z0-9]+)\b[^>]*\bdata-t\b[^>]*>(.*?)</\1>", body, re.S):
        add(m.group(2).strip(), "index.html: надпись на экране (HTML внутри сохранить)")
    for m in re.finditer(r'aria-label="([^"]*)"[^>]*data-t-aria', body):
        add(m.group(1), "index.html: подпись кнопки для экранного диктора")
    for m in re.finditer(r"T\('((?:[^'\\]|\\.)*)'\)", html):
        add(m.group(1), "index.html: строка в коде ({place}, {best}, {n} — подстановки, сохранить)")
    out.append({"key": "__minutes", "where": "формы «N минут без сбоев» по числу — список строк (см. i18n_build.py)"})
    return out


def main() -> None:
    os.makedirs(os.path.join(HERE, "i18n"), exist_ok=True)
    ks = keys()
    if "--strings" in sys.argv:
        with open(os.path.join(HERE, "i18n", "ru.json"), "w", encoding="utf-8") as f:
            json.dump(ks, f, ensure_ascii=False, indent=1)
        print("i18n/ru.json:", len(ks), "строк")
        return
    want = [k["key"] for k in ks]
    dict_ = {}
    bad = []
    for name in sorted(os.listdir(os.path.join(HERE, "i18n"))):
        code = name[:-5]
        if not name.endswith(".json") or code == "ru":
            continue
        tr = json.load(open(os.path.join(HERE, "i18n", name), encoding="utf-8"))
        miss = [k for k in want if not tr.get(k)]
        if miss:
            bad.append(f"[{code}] нет перевода ({len(miss)}): " + " | ".join(m[:50] for m in miss[:8]))
        for k in want:
            v = tr.get(k)
            if isinstance(v, str) and k != "__minutes":
                for ph in re.findall(r"\{\w+\}", k):
                    if ph not in v:
                        bad.append(f"[{code}] нет {ph} в переводе: {k[:50]}")
                if v.count("<") != k.count("<"):
                    bad.append(f"[{code}] теги не совпадают: {k[:50]}")
        dict_[code] = {k: tr[k] for k in want if tr.get(k)}
    js_path = os.path.join(HERE, "i18n.js")
    js = open(js_path, encoding="utf-8").read()
    js = re.sub(r"/\*DICT\*/.*?/\*END\*/", lambda m: "/*DICT*/" + json.dumps(dict_, ensure_ascii=False) + "/*END*/", js, flags=re.S)
    with open(js_path, "w", encoding="utf-8") as f:
        f.write(js)
    print("i18n.js: языки", ", ".join(dict_) or "—")
    if bad:
        print(*bad, sep="\n")
        sys.exit(1)


if __name__ == "__main__":
    main()
