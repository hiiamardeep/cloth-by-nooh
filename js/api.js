// NOOH Clothing — Google Sheets CMS API client

function assertCmsConfigured() {
    if (
        !CMS_API_URL ||
        CMS_API_URL.includes("PASTE_YOUR_GOOGLE_APPS_SCRIPT")
    ) {
        throw new Error("CMS_API_URL is not configured.");
    }
}

async function getSiteData() {
    assertCmsConfigured();

    const response = await fetch(CMS_API_URL, {
        method: "GET",
        cache: "no-store"
    });

    if (!response.ok) {
        throw new Error(`CMS request failed: ${response.status}`);
    }

    const data = await response.json();

    if (!data.ok) {
        throw new Error(data.error || "CMS returned an error.");
    }

    return data;
}

async function sendAppointment(payload) {
    assertCmsConfigured();

    const body = new URLSearchParams();

    Object.entries(payload || {}).forEach(([key, value]) => {
        body.append(key, value ?? "");
    });

    const response = await fetch(CMS_API_URL, {
        method: "POST",
        headers: {
            "Content-Type": "application/x-www-form-urlencoded;charset=UTF-8"
        },
        body
    });

    if (!response.ok) {
        throw new Error(`Appointment request failed: ${response.status}`);
    }

    return response.json();
}
