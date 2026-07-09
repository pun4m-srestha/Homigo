const taxSwitch = document.getElementById("switchCheckDefault");

if (taxSwitch) {

    taxSwitch.addEventListener("change", () => {

        const taxInfos = document.querySelectorAll(".taxInfo");

        taxInfos.forEach(info => {

            const price = Number(info.dataset.price);

            if (taxSwitch.checked) {

                const total = Math.round(price * 1.18);

                info.innerHTML = `&nbsp;&nbsp;<strong>₹ ${total.toLocaleString("en-IN")} total (incl. GST)</strong>`;
                info.style.display = "inline";

            } else {

                info.style.display = "none";

            }

        });

    });

}