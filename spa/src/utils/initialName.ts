export function initialName(fullName: string | undefined): string {
  if (!fullName) return "";
  const _name = fullName.trim().split(" ");

  if (_name.length > 1) {
    const index = _name.length - 1;
    return `${_name[0].slice(0, 1)}${_name[index].slice(0, 1)}`.toUpperCase();
  }

  return `${_name[0].slice(0, 2)}`.toUpperCase();
}
