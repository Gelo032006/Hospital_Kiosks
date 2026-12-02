
    // ==============================
    // LIVE DATE AND TIME
    // ==============================

    function updateDateTime() {

        const now = new Date();

        // Get current date
        const dateOptions = {
            weekday: 'short',
            month: 'short',
            day: 'numeric',
            year: 'numeric'
        };

        const currentDate = now.toLocaleDateString(
            'en-US',
            dateOptions
        );

        // Get current time
        const currentTime = now.toLocaleTimeString(
            'en-US',
            {
                hour: '2-digit',
                minute: '2-digit',
                second: '2-digit',
                hour12: false
            }
        );

        // Display date and time
        document.getElementById('current-date').textContent =
            currentDate;

        document.getElementById('current-time').textContent =
            currentTime;
    }


    // Update every second
    updateDateTime();

    setInterval(updateDateTime, 1000);


    // ==============================
    // PAGE NAVIGATION
    // ==============================

    const featureTitles = {
        'hospital.html': 'About Our Hospital',
        'queuing.html': 'Patient Queue',
        'faq.html': 'Help & Inquiries',
        'map.html': 'Building 2 · Ground Floor Map',
        'staff.html': 'Staff Management'
    };
    let lastFeatureTrigger = null;

    function openPage(page) {
        const modal = document.getElementById('feature-modal');
        const frame = document.getElementById('feature-frame');
        const title = document.getElementById('feature-modal-title');
        if (!modal || !frame || !title) {
            window.location.href = page;
            return;
        }
        if (page === 'index.html' || page === './index.html') {
            closeFeaturePopup();
            return;
        }
        if (!Object.prototype.hasOwnProperty.call(featureTitles, page)) return;

        if (modal.hidden) lastFeatureTrigger = document.activeElement;
        title.textContent = featureTitles[page];
        frame.hidden = false;
        modal.hidden = false;
        modal.setAttribute('aria-hidden', 'false');
        document.body.classList.add('feature-modal-open');
        frame.title = featureTitles[page];
        frame.src = page;
        document.getElementById('feature-back-button').focus();
    }

    function closeFeaturePopup() {
        const modal = document.getElementById('feature-modal');
        const frame = document.getElementById('feature-frame');
        if (!modal || modal.hidden) return;
        modal.hidden = true;
        modal.setAttribute('aria-hidden', 'true');
        document.body.classList.remove('feature-modal-open');
        frame.src = 'about:blank';
        if (lastFeatureTrigger && document.contains(lastFeatureTrigger)) lastFeatureTrigger.focus();
    }

    document.getElementById('feature-back-button')?.addEventListener('click', closeFeaturePopup);
    document.querySelectorAll('[data-close-feature]').forEach(element => element.addEventListener('click', closeFeaturePopup));
    document.addEventListener('keydown', event => {
        if (event.key === 'Escape') closeFeaturePopup();
    });
    document.getElementById('feature-modal')?.addEventListener('click', event => {
        if (event.target.classList.contains('feature-modal-backdrop')) closeFeaturePopup();
    });

    window.addEventListener('message', event => {
        const frame = document.getElementById('feature-frame');
        if (!frame || event.source !== frame.contentWindow || !event.data || event.data.type !== 'kiosk-popup-navigate') return;
        openPage(event.data.page);
    });
