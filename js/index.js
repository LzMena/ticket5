function checkAccess() {
    let isPaid = document.getElementById("isPaid").checked;
    let plan = document.getElementById("plan").value.toLowerCase();

    let accessLevel = "";
    let message = "";

    if (!isPaid) {
        accessLevel = "blocked";
        message = "Acceso bloqueado";
    } else if (plan === "premium") {
        accessLevel = "full";
        message = "Acceso completo";
    } else if (plan === "basico" || plan === "básico") {
        accessLevel = "limited";
        message = "Acceso limitado";
    } else {
        message = "Plan no válido";
    }

    document.getElementById("result").innerText =
        "Resultado: " + message;
}