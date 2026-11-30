"""Capturas reproducibles de la evaluación experta en la base local de QA."""

from pathlib import Path
from playwright.sync_api import sync_playwright

ROOT = Path(__file__).resolve().parents[1]
OUT = ROOT / "evidencias" / "ux"
BASE = "http://localhost:3001"


def local_env():
    values = {}
    for line in (ROOT / ".env").read_text(encoding="utf-8-sig").splitlines():
        if "=" in line and not line.lstrip().startswith("#"):
            key, value = line.split("=", 1)
            values[key] = value
    return values


def capture(page, filename):
    path = OUT / filename
    page.screenshot(path=str(path), full_page=True)
    print(filename)


def main():
    env = local_env()
    OUT.mkdir(parents=True, exist_ok=True)
    with sync_playwright() as playwright:
        browser = playwright.chromium.launch(
            headless=True,
            executable_path=r"C:\Program Files\Google\Chrome\Application\chrome.exe",
        )
        page = browser.new_page(viewport={"width": 390, "height": 844}, device_scale_factor=1)
        page.goto(BASE, wait_until="networkidle")
        capture(page, "UX-01-acceso-movil.png")

        page.locator("#correo").fill(env["TEST_ADMIN_CORREO"])
        page.locator("#contrasena").fill(env["TEST_ADMIN_CONTRASENA"])
        page.locator("#btnIngresar").click()
        page.wait_for_url("**/admin.html")
        page.get_by_role("heading", name="Panel de administración").wait_for()
        capture(page, "UX-02-administracion-movil.png")

        page.goto(BASE + "/biblioteca.html", wait_until="networkidle")
        page.get_by_role("heading", name="Catálogo").wait_for()
        capture(page, "UX-03-biblioteca-movil.png")

        libro_con_historial = page.locator("#libros tr").filter(has_text="Libro QA Usabilidad Editado")
        page.once("dialog", lambda dialog: dialog.accept())
        libro_con_historial.get_by_role("button", name="Eliminar").click()
        page.locator("#estado").get_by_text("El libro tiene un historial de préstamos.").wait_for()
        capture(page, "UX-05-eliminacion-restringida.png")

        page.goto(BASE + "/auditoria.html", wait_until="networkidle")
        page.get_by_role("heading", name="Registro de auditoría").wait_for()
        page.locator("#filtroTipo").select_option(label="Inicio de sesión fallido")
        page.get_by_text("No hay registros para mostrar.").wait_for()
        capture(page, "UX-04-auditoria-movil.png")
        browser.close()


if __name__ == "__main__":
    main()
