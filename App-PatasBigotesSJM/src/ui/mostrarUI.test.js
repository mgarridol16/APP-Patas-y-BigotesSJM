import { test } from "node:test";
import assert from "node:assert/strict";

test("instalaciones se muestra solo para administradores", async () => {
    const clases = new Set(["oculto"]);
    const instalaciones = {
        classList: {
            add: (clase) => clases.add(clase),
            remove: (clase) => clases.delete(clase),
        },
    };
    globalThis.document = {
        querySelector: (selector) => selector === "#li-instalaciones" ? instalaciones : null,
    };

    const { mostrarMenuSegunRol } = await import("./mostrarUI.js");

    for (const [rol, oculto] of [
        ["administrador", false],
        ["adoptante", true],
        ["admin", false],
        ["personal", true],
        ["veterinario", true],
        [null, true],
    ]) {
        mostrarMenuSegunRol(rol);
        assert.equal(clases.has("oculto"), oculto, `rol: ${rol}`);
    }
});
