document.addEventListener("DOMContentLoaded", () => {

    const intro = document.querySelector(".case-intro");

    if (!intro) {
        return;
    }

    const introShown =
        sessionStorage.getItem("casefileIntroShown");

    if (introShown) {
        intro.remove();
        return;
    }

    sessionStorage.setItem(
        "casefileIntroShown",
        "true"
    );


    /* -----------------------------------------
       TYPEWRITER STATUS
       ----------------------------------------- */

    const status =
        document.querySelector(".intro-status");

    const message =
        "INITIALIZING INVESTIGATION SYSTEM...";

    if (status) {

        status.textContent = "";

        let index = 0;

        const typeText = () => {

            if (index < message.length) {

                status.textContent +=
                    message[index];

                index++;

                setTimeout(
                    typeText,
                    35
                );
            }
        };

        typeText();
    }


    /* -----------------------------------------
       HIDE INTRO
       ----------------------------------------- */

    setTimeout(() => {

        intro.classList.add("hide");

    }, 3000);


    /* -----------------------------------------
       REMOVE INTRO
       ----------------------------------------- */

    setTimeout(() => {

        intro.remove();

    }, 3900);

});