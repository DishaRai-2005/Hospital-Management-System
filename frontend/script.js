function togglePassword() {

    const password = document.getElementById("Password");

    const icon = document.querySelector(".eye-icon i");

    if (password.type === "password") {

        password.type = "text";

        icon.classList.remove("fa-eye");

        icon.classList.add("fa-eye-slash");
    }

    else {

        password.type = "password";

        icon.classList.remove("fa-eye-slash");

        icon.classList.add("fa-eye");
    }
}


// ================= LOGIN FORM =================

const form = document.querySelector("form");

if (form) {

    form.addEventListener("submit", async function (e) {

        e.preventDefault();

        document.getElementById("loader").style.display = "flex";

        const email =
            document.getElementById("EID").value;

        const password =
            document.getElementById("Password").value;

        try {

            const response = await fetch(
                "http://localhost:5000/login",
                {
                    method: "POST",

                    headers: {
                        "Content-Type": "application/json"
                    },

                    body: JSON.stringify({
                        email,
                        password
                    })
                }
            );

            const data = await response.json();

            document.getElementById("loader").style.display = "none";

            if (data.success) {

                alert(data.message);

                window.location.href = "dashboard.html";
            }

            else {

                alert(data.message);
            }
        }

        catch (error) {

            document.getElementById("loader").style.display = "none";

            alert("Server Error");
        }
    });
}


// ================= SIDEBAR NAVIGATION =================

function goToPage(page) {

    window.location.href = page;
}


// ================= LOGOUT =================

function logout() {

    alert("Logged out successfully");

    window.location.href = "login.html";
}