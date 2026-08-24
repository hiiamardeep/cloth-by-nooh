const header = document.getElementById("siteHeader");
const menuButton = document.getElementById("menuButton");
const mobileMenu = document.getElementById("mobileMenu");
const form = document.getElementById("appointmentForm");
const formMessage = document.getElementById("formMessage");


// =====================================================
// HEADER
// =====================================================

window.addEventListener("scroll", () => {
    if (!header) return;

    header.classList.toggle(
        "scrolled",
        window.scrollY > 40
    );
});


// =====================================================
// MOBILE NAVIGATION
// =====================================================

if (menuButton && mobileMenu) {

    menuButton.addEventListener("click", () => {

        const open =
            mobileMenu.classList.toggle("open");

        menuButton.setAttribute(
            "aria-expanded",
            String(open)
        );
    });


    mobileMenu.querySelectorAll("a").forEach(link => {

        link.addEventListener("click", () => {

            mobileMenu.classList.remove("open");

            menuButton.setAttribute(
                "aria-expanded",
                "false"
            );

        });

    });

}


// =====================================================
// SAFE TEXT
// =====================================================

function setText(id, value) {

    const element =
        document.getElementById(id);

    if (!element) return;

    // Keep existing fallback HTML text when CMS value is empty
    if (value == null || String(value).trim() === "") return;

    element.textContent = value;
}


function setHTML(id, value) {

    const element =
        document.getElementById(id);

    if (!element) return;

    if (value == null || String(value).trim() === "") return;

    element.innerHTML = value;
}


function setAttribute(id, attribute, value) {

    const element =
        document.getElementById(id);

    if (!element || value == null) return;

    element.setAttribute(
        attribute,
        value
    );

}


// =====================================================
// GOOGLE SHEETS CMS
// =====================================================

async function loadSite() {

    try {

        const data =
            await getSiteData();


        // =================================================
        // BUSINESS
        // =================================================

        const business =
            data.business || {};


        setText(
            "address",
            business.address
        );

        setText(
            "phone",
            business.phone
        );

        setText(
            "hours",
            business.hours
        );


        if (business.whatsapp) {

            setAttribute(
                "whatsapp",
                "href",
                `https://wa.me/${
                    String(
                        business.whatsapp
                    ).replace(/\D/g, "")
                }`
            );

        }


        // Business information can also control
        // general website content.

        if (business.logo_name) {
            setText("siteLogoName", business.logo_name);
            setText("footerLogoName", business.logo_name);
        }

        if (business.logo_sub) {
            setText("siteLogoSub", business.logo_sub);
            setText("footerLogoSub", business.logo_sub);
        }

        setText(
            "businessLocation",
            business.location ||
            business.address
        );


        setText(
            "footerTagline",
            business.footer_tagline
        );

        setText(
            "footerCopyright",
            business.footer_copyright
        );

        setText(
            "footerNote",
            business.footer_note
        );


        // =================================================
        // PAGE TITLE / DESCRIPTION
        // =================================================

        if (business.site_title) {

            document.title =
                business.site_title;

        }


        setAttribute(
            "pageDescription",
            "content",
            business.site_description
        );


        // =================================================
        // HERO
        // =================================================

        const hero =
            data.hero || {};


        const heroSection =
            document.querySelector(".hero");

        const heroImage =
            document.querySelector(".hero-image");


        if (heroSection) {

            if (
                String(hero.active)
                    .toLowerCase() !== "true"
            ) {

                heroSection.style.display =
                    "none";

            }

        }


        if (
            heroImage &&
            hero.background_image
        ) {

            heroImage.style.backgroundImage =
                `url("${hero.background_image}")`;

        }


        setText(
            "heroEyebrow",
            hero.eyebrow
        );

        setText(
            "heroMeta",
            hero.meta
        );

        setText(
            "heroSmall",
            hero.small_text
        );

        setText(
            "heroTitle",
            hero.title
        );

        setText(
            "heroDescription",
            hero.description
        );

        setText(
            "heroButtonText",
            hero.button_text
        );


        if (hero.button_link) {

            setAttribute(
                "heroButton",
                "href",
                hero.button_link
            );

        }


        setText(
            "heroScrollText",
            hero.scroll_text
        );


        // =================================================
        // INTRO
        // =================================================

        setText(
            "introLabel",
            business.intro_label
        );

        setText(
            "introTitle",
            business.intro_title
        );

        setText(
            "introLead",
            business.intro_lead
        );

        setText(
            "introText",
            business.intro_text
        );

        setText(
            "introText2",
            business.intro_text_2
        );

        setText(
            "introLinkText",
            business.intro_link_text
        );


        // =================================================
        // SERVICES SECTION
        // =================================================

        setText(
            "servicesTitle",
            business.services_title
        );

        setText(
            "servicesDescription",
            business.services_description
        );


        const services =
            (data.services || []).filter(
                service =>
                    String(
                        service.name || ""
                    ).trim() !== ""
            );


        const serviceGrid =
            document.getElementById(
                "serviceGrid"
            );


        const serviceSelect =
            document.getElementById(
                "serviceSelect"
            );


        if (serviceGrid) {

            serviceGrid.innerHTML =
                services.length

                    ? services.map(
                        (service, index) => `

                            <article class="service-card">

                                <span class="service-no">
                                    ${String(
                                        index + 1
                                    ).padStart(2, "0")}
                                </span>

                                <div>

                                    <h3>
                                        ${escapeHTML(
                                            service.name
                                        )}
                                    </h3>

                                    <p>
                                        ${escapeHTML(
                                            service.description
                                        )}
                                    </p>

                                    <p class="service-price">
                                        ${escapeHTML(
                                            service.price
                                        )}
                                    </p>

                                </div>

                                <a href="#appointment">
                                    ${escapeHTML(
                                        business.service_link_text ||
                                        "Enquire"
                                    )} ↗
                                </a>

                            </article>

                        `
                    ).join("")

                    : `
                        <p class="empty-message">
                            ${escapeHTML(
                                business.no_services_message ||
                                ""
                            )}
                        </p>
                    `;

        }


        // Service dropdown

        if (serviceSelect) {

            serviceSelect.innerHTML =
                `<option value=""></option>`;


            services.forEach(service => {

                const option =
                    document.createElement(
                        "option"
                    );

                option.value =
                    service.name;

                option.textContent =
                    service.name;

                serviceSelect.appendChild(
                    option
                );

            });

        }


        // =================================================
        // COLLECTION
        // =================================================

        setText(
            "collectionTitle",
            business.collection_title
        );

        setText(
            "collectionDescription",
            business.collection_description
        );


        const collection =
            (data.collection || []).filter(
                item =>
                    String(
                        item.title || ""
                    ).trim() !== ""
            );


        const collectionGrid =
            document.getElementById(
                "collectionGrid"
            );


        if (collectionGrid) {

            collectionGrid.innerHTML =
                collection.length

                    ? collection.map(
                        (item, index) => `

                            <article
                                class="work-card ${
                                    index === 0
                                        ? "work-large"
                                        : ""
                                }"
                            >

                                <img
                                    src="${escapeHTML(
                                        item.image
                                    )}"
                                    alt="${escapeHTML(
                                        item.title
                                    )}"
                                    loading="lazy"
                                >

                                <div>

                                    <span>
                                        ${escapeHTML(
                                            item.category
                                        )}
                                    </span>

                                    <h3>
                                        ${escapeHTML(
                                            item.title
                                        )}
                                    </h3>

                                </div>

                            </article>

                        `
                    ).join("")

                    : `
                        <p class="empty-message">
                            ${escapeHTML(
                                business.no_collection_message ||
                                ""
                            )}
                        </p>
                    `;

        }




        // =================================================
        // ABOUT
        // =================================================

        setText(
            "aboutTitle",
            business.about_title
        );

        setText(
            "aboutLead",
            business.about_lead
        );

        setText(
            "aboutText",
            business.about_text
        );

        setText(
            "aboutText2",
            business.about_text_2
        );


        setText(
            "value1",
            business.value_1
        );

        setText(
            "value2",
            business.value_2
        );

        setText(
            "value3",
            business.value_3
        );

        setText(
            "value4",
            business.value_4
        );


        // =================================================
        // APPOINTMENT
        // =================================================

        setText(
            "appointmentTitle",
            business.appointment_title
        );

        setText(
            "appointmentDescription",
            business.appointment_description
        );

        setText(
            "appointmentNoteLabel",
            business.appointment_note_label
        );

        setText(
            "appointmentNote",
            business.appointment_note
        );

        setText(
            "serviceFieldLabel",
            business.service_field_label
        );

        setText(
            "notesLabel",
            business.notes_label
        );

        setText(
            "submitButtonText",
            business.submit_button_text
        );


        // =================================================
        // APPOINTMENT TIMES
        // =================================================

        const timeSelect =
            document.getElementById(
                "timeSelect"
            );


        if (
            timeSelect &&
            business.appointment_times
        ) {

            const times =
                String(
                    business.appointment_times
                )
                .split(",")
                .map(
                    time => time.trim()
                )
                .filter(Boolean);


            timeSelect.innerHTML =
                `<option value=""></option>`;


            times.forEach(time => {

                const option =
                    document.createElement(
                        "option"
                    );

                option.value =
                    time;

                option.textContent =
                    time;

                timeSelect.appendChild(
                    option
                );

            });

        }


        // =================================================
        // CONTACT
        // =================================================

        setText(
            "contactTitle",
            business.contact_title
        );

        setText(
            "contactLead",
            business.contact_lead
        );

        setText(
            "addressLabel",
            business.address_label
        );

        setText(
            "phoneLabel",
            business.phone_label
        );

        setText(
            "hoursLabel",
            business.hours_label
        );

        setText(
            "whatsappText",
            business.whatsapp_text
        );

        // Prefer tel: link on phone when a number is present
        if (business.phone) {
            const phoneEl =
                document.getElementById("phone");

            if (phoneEl) {
                const digits =
                    String(business.phone)
                        .replace(/\D/g, "");

                phoneEl.innerHTML = digits
                    ? `<a href="tel:${digits}">${escapeHTML(
                          business.phone
                      )}</a>`
                    : escapeHTML(business.phone);
            }
        }


    } catch (error) {

        console.error(
            "Nooh Clothing CMS:",
            error
        );


        const serviceGrid =
            document.getElementById(
                "serviceGrid"
            );

        const collectionGrid =
            document.getElementById(
                "collectionGrid"
            );


        if (serviceGrid) {

            serviceGrid.innerHTML = "";

        }


        if (collectionGrid) {

            collectionGrid.innerHTML = "";

        }

    }

}


// =====================================================
// ESCAPE HTML
// =====================================================

function escapeHTML(value) {

    return String(
        value ?? ""
    ).replace(
        /[&<>"']/g,
        char => ({
            "&": "&amp;",
            "<": "&lt;",
            ">": "&gt;",
            '"': "&quot;",
            "'": "&#039;"
        })[char]
    );

}


// =====================================================
// LOAD CMS
// =====================================================

loadSite();


// =====================================================
// APPOINTMENT FORM
// =====================================================

if (form) {

    form.addEventListener(
        "submit",
        async event => {

            event.preventDefault();


            if (formMessage) {

                formMessage.textContent = "";

            }


            try {

                const payload =
                    Object.fromEntries(
                        new FormData(form)
                    );


                payload.type =
                    "appointment";


                const result =
                    await sendAppointment(
                        payload
                    );


                if (!result.ok) {

                    throw new Error(
                        result.error ||
                        "Submission failed"
                    );

                }


                if (formMessage) {

                    formMessage.textContent =
                        "Request received.";

                }


                form.reset();


            } catch (error) {

                console.error(
                    "Appointment:",
                    error
                );


                if (formMessage) {

                    formMessage.textContent =
                        "Unable to send your request.";

                }

            }

        }
    );

}