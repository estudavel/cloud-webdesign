"""Valida o catálogo de Agent Skills deste checkout."""
import json
import re
from pathlib import Path

import yaml

ROOT = Path(__file__).resolve().parents[2]
SKILLS = ROOT / ".agents" / "skills"
FIELDS = {"name", "description", "license", "compatibility", "metadata", "allowed-tools"}


def validate_skill(directory):
    errors = []
    skill = directory / "SKILL.md"
    if not skill.is_file():
        return [f"{directory.name}: SKILL.md ausente"]

    header = re.match(r"\A---\s*\n(.*?)\n---(?:\n|\Z)", skill.read_text(), re.S)
    if not header:
        return [f"{directory.name}: frontmatter YAML ausente"]
    try:
        metadata = yaml.safe_load(header[1])
    except yaml.YAMLError as error:
        return [f"{directory.name}: YAML inválido ({error})"]
    if not isinstance(metadata, dict):
        return [f"{directory.name}: o frontmatter precisa ser um mapa"]

    name = metadata.get("name")
    if name != directory.name or not re.fullmatch(r"[a-z0-9]+(?:-[a-z0-9]+)*", directory.name) or len(directory.name) > 64:
        errors.append(f"{directory.name}: nome inválido ou diferente da pasta")
    description = metadata.get("description")
    if not isinstance(description, str) or not 0 < len(description.strip()) <= 1024:
        errors.append(f"{directory.name}: descrição inválida")
    if extra := metadata.keys() - FIELDS:
        errors.append(f"{directory.name}: campos extras no frontmatter: {sorted(extra)}")
    if not (directory / "LICENSE").is_file():
        errors.append(f"{directory.name}: licença ausente")
    return errors


def main():
    sources = json.loads(Path(__file__).with_name("sources.json").read_text())
    names = [name for source in sources for name in source["skills"]]
    directories = {p.name for p in SKILLS.iterdir() if p.is_dir()}
    errors = []
    if len(names) != len(set(names)) or directories != set(names):
        errors.append(f"Catálogo divergente: esperadas {sorted(names)}, encontradas {sorted(directories)}")
    for source in sources:
        if not re.fullmatch(r"[0-9a-f]{40}", source["commit"]):
            errors.append(f"Commit inválido: {source['repository']}")
    if symlinks := [str(p.relative_to(ROOT)) for p in SKILLS.rglob("*") if p.is_symlink()]:
        errors.append(f"Links simbólicos encontrados: {symlinks}")
    for directory in sorted(directories):
        errors.extend(validate_skill(SKILLS / directory))
    if errors:
        raise SystemExit("\n".join(errors))
    print(f"{len(names)} skills válidas, provenientes de {len(sources)} fontes com commits registrados.")


if __name__ == "__main__":
    main()
