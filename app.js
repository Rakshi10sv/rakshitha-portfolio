'use strict';

const $ = s => document.querySelector(s);
const d = window.PORTFOLIO;

// CREATE ELEMENTS
const el = (tag, cls, text) => {
    const n = document.createElement(tag);

    if (cls) n.className = cls;

    if (text !== undefined) n.textContent = text;

    return n;
};

// TECHNOLOGY TAGS
function tags(items = []) {
    const n = el('div', 'tags');

    items.forEach(t => {
        n.append(el('span', 'tag', t));
    });

    return n;
}

// TECHNICAL SKILLS
Object.entries(d.skills).forEach(([name, items]) => {

    const c = el('article', 'card');

    c.append(
        el('h3', '', name),
        tags(items)
    );

    $('#skillgrid').append(c);

});

// HIDE CURRENTLY LEARNING SECTION
const learningSection = $('.learning');

if (learningSection) {
    learningSection.remove();
}

// PROJECT VISUALS
function visual(p) {

    const v = el('div', 'visual');

    const diagrams = {
        twin: [
            'TASK DATA',
            'ML PREDICTION',
            'OPTIMIZATION',
            'SCHEDULE'
        ],

        career: [
            'CAREER',
            'SKILLS',
            'ROADMAP'
        ],

        sql: [
            'QUESTION',
            'GEMINI',
            'SQL'
        ],

        rag: [
            'DOCUMENT',
            'RETRIEVAL',
            'ANSWER'
        ]
    };

    const labels = diagrams[p.visual] || [
        'INPUT',
        'PROCESS',
        'OUTPUT'
    ];

    const ns = 'http://www.w3.org/2000/svg';

    const svg = document.createElementNS(ns, 'svg');

    svg.setAttribute('viewBox', '0 0 320 220');
    svg.setAttribute('aria-hidden', 'true');

    function shape(t, attrs, txt) {

        const x = document.createElementNS(ns, t);

        Object.entries(attrs).forEach(([k, val]) => {
            x.setAttribute(k, val);
        });

        if (txt) x.textContent = txt;

        svg.append(x);
    }

    labels.forEach((label, i) => {

        const y = 15 + i * (190 / labels.length);

        if (i) {
            shape('path', {
                d: `M160 ${y - 17} V${y}`,
                stroke: '#a78bfa',
                'stroke-width': 2
            });
        }

        shape('rect', {
            x: 55,
            y,
            width: 210,
            height: 30,
            rx: 7,
            fill: '#211b35',
            stroke: '#7963a8'
        });

        shape('text', {
            x: 160,
            y: y + 19,
            'text-anchor': 'middle',
            fill: '#e4d9ff',
            'font-size': 11,
            'font-family': 'monospace'
        }, label);

    });

    v.append(
        svg,
        el(
            'small',
            '',
            'CONCEPTUAL WORKFLOW · NOT A SCREENSHOT'
        )
    );

    return v;
}

// PROJECT LINKS
function links(p, container) {

    for (const [label, url] of [
        ['GitHub ↗', p.repo],
        ['Live demo ↗', p.demo]
    ]) {

        if (url && /^https:\/\//.test(url)) {

            const a = el('a', 'secondary', label);

            a.href = url;
            a.target = '_blank';
            a.rel = 'noopener noreferrer';

            container.append(a);
        }
    }

    if (!p.repo && !p.demo) {

        container.append(
            el(
                'small',
                'muted',
                'Repository / demo links not yet provided.'
            )
        );
    }
}

// PROJECT DETAILS
function detail(p) {

    const b = $('#detailbody');

    b.replaceChildren(
        el('p', 'projecttype', p.type),
        el('h2', '', p.title),
        el('p', '', p.description),
        el('h3', '', 'Problem'),
        el('p', '', p.problem),
        el('h3', '', 'Key features')
    );

    const ul = el('ul');

    p.features.forEach(f => {
        ul.append(el('li', '', f));
    });

    b.append(
        ul,
        el('h3', '', 'Contribution'),
        el('p', '', p.contribution),
        tags(p.tech)
    );

    const a = el('div', 'actions');

    links(p, a);

    b.append(a);

    $('#detail').showModal();
}

// PROJECT CARDS
function card(p, featured) {

    const c = el(
        'article',
        'card projectcard' +
        (featured ? ' featured' : '')
    );

    const info = el('div');

    info.append(
        el('p', 'projecttype', p.type),
        el('h3', '', p.title),
        el('p', '', p.description),
        tags(p.tech)
    );

    const actions = el('div', 'actions');

    const button = el(
        'button',
        '',
        'Explore project ↗'
    );

    button.type = 'button';

    button.addEventListener('click', () => {
        detail(p);
    });

    actions.append(button);

    links(p, actions);

    info.append(actions);

    c.append(
        visual(p),
        info
    );

    return c;
}

// RENDER PROJECTS
if (d.projects.length > 0) {

    $('#featured').append(
        card(d.projects[0], true)
    );

    d.projects.slice(1).forEach(p => {

        $('#projectrail').append(
            card(p, false)
        );

    });
}

// CLOSE PROJECT DETAILS
$('#close').onclick = () => {
    $('#detail').close();
};

$('#detail').addEventListener('click', e => {

    if (e.target === $('#detail')) {

        const r = e.target.getBoundingClientRect();

        if (
            e.clientX < r.left ||
            e.clientX > r.right ||
            e.clientY < r.top ||
            e.clientY > r.bottom
        ) {
            e.target.close();
        }
    }
});

// HORIZONTAL PROJECT SCROLLING
for (const [id, dir] of [
    ['prev', -1],
    ['next', 1]
]) {

    $('#' + id).onclick = () => {

        $('#projectrail').scrollBy({

            left: dir * 400,

            behavior: matchMedia(
                '(prefers-reduced-motion: reduce)'
            ).matches ? 'instant' : 'smooth'

        });
    };
}

// EXPERIENCE AND EDUCATION
for (const key of ['experience', 'education']) {

    d[key].forEach(x => {

        const n = el('article', 'event');

        n.append(
            el('small', '', x.date),
            el('h4', '', x.title),
            el('p', '', x.place),
            el('p', '', x.body)
        );

        $('#' + key).append(n);
    });
}

// CERTIFICATIONS
d.certs.forEach(x => {

    $('#certs').append(
        el('article', 'card', x)
    );

});

// AWARDS AND ACHIEVEMENTS
const awardsContainer = $('#awards');

if (awardsContainer && d.awards) {

    d.awards.forEach(award => {

        const awardCard = el('article', 'card');

        awardCard.append(
            el('h3', '', '🏆 ' + award.title),
            el('p', '', award.description)
        );

        awardsContainer.append(awardCard);

    });
}

// MOBILE NAVIGATION
const menu = $('#menu');
const nav = $('#navlinks');

function closeMenu() {

    nav.classList.remove('open');

    menu.setAttribute(
        'aria-expanded',
        'false'
    );
}

menu.onclick = () => {

    const open = nav.classList.toggle('open');

    menu.setAttribute(
        'aria-expanded',
        String(open)
    );
};

nav.querySelectorAll('a').forEach(a => {

    a.addEventListener('click', closeMenu);

});

document.addEventListener('keydown', e => {

    if (e.key === 'Escape') {
        closeMenu();
    }

});

// BACK TO TOP
$('#top').onclick = () => {

    window.scrollTo({

        top: 0,

        behavior: matchMedia(
            '(prefers-reduced-motion: reduce)'
        ).matches ? 'instant' : 'smooth'

    });
};

// SCROLL PROGRESS
function scroll() {

    const max =
        document.documentElement.scrollHeight -
        innerHeight;

    $('#progress').style.width =
        (max > 0 ? scrollY / max * 100 : 0) + '%';

    $('#top').classList.toggle(
        'visible',
        scrollY > 500
    );
}

window.addEventListener(
    'scroll',
    scroll,
    { passive: true }
);

scroll();

// AUTOMATIC COPYRIGHT YEAR
$('#year').textContent =
    new Date().getFullYear();

// SCROLL REVEAL ANIMATIONS
if ('IntersectionObserver' in window) {

    const obs = new IntersectionObserver(

        entries => entries.forEach(e => {

            if (e.isIntersecting) {

                e.target.classList.add('shown');

                obs.unobserve(e.target);
            }

        }),

        { threshold: .05 }
    );

    document.querySelectorAll('.section').forEach(s => {

        s.classList.add('reveal');

        obs.observe(s);
    });

    const navobs = new IntersectionObserver(

        entries => entries.forEach(e => {

            if (e.isIntersecting) {

                nav.querySelectorAll('a').forEach(a => {

                    a.classList.toggle(
                        'active',
                        a.hash === '#' + e.target.id
                    );

                });
            }

        }),

        {
            rootMargin: '-20% 0px -55% 0px'
        }
    );

    document.querySelectorAll('.section').forEach(s => {

        navobs.observe(s);

    });
}

// ANIMATED HERO TEXT
if (!matchMedia(
    '(prefers-reduced-motion: reduce)'
).matches) {

    const words = [
        'Building intelligent applications',
        'Developing REST APIs',
        'Exploring machine learning',
        'Engineering LLM solutions'
    ];

    let i = 0;

    setInterval(() => {

        $('#rotate').textContent =
            words[++i % words.length];

    }, 2800);
}

// ========================================
// CUSTOM SUCCESS AND ERROR POPUP
// ========================================

function showPopup(success, title, message) {

    const existing = $('#messagePopup');

    if (existing) {
        existing.remove();
    }

    const previousFocus = document.activeElement;

    const popup = document.createElement('dialog');

    popup.id = 'messagePopup';

    popup.setAttribute(
        'aria-labelledby',
        'popupTitle'
    );

    popup.setAttribute(
        'aria-describedby',
        'popupMessage'
    );

    popup.style.cssText = `
        width: min(420px, 90vw);
        max-width: 90vw;
        box-sizing: border-box;
        background: linear-gradient(
            145deg,
            #1b1729,
            #101018
        );
        border: 1px solid #59428a;
        border-radius: 24px;
        padding: 38px 28px;
        text-align: center;
        color: white;
        box-shadow: 0 20px 80px
            rgba(124, 58, 237, 0.25);
        margin: auto;
    `;

    const symbol = el(
        'div',
        '',
        success ? '✓' : '!'
    );

    symbol.setAttribute('aria-hidden', 'true');

    symbol.style.cssText = `
        width: 78px;
        height: 78px;
        border-radius: 50%;
        display: flex;
        align-items: center;
        justify-content: center;
        margin: 0 auto 22px;
        font-size: 42px;
        font-weight: bold;
        background: ${
            success
            ? 'rgba(74,222,128,0.12)'
            : 'rgba(248,113,113,0.12)'
        };
        color: ${
            success ? '#4ade80' : '#f87171'
        };
        border: 2px solid ${
            success ? '#4ade80' : '#f87171'
        };
    `;

    const heading = el('h2', '', title);

    heading.id = 'popupTitle';

    heading.style.cssText = `
        font-size: 25px;
        margin: 0 0 12px;
        color: #ffffff;
    `;

    const description = el('p', '', message);

    description.id = 'popupMessage';

    description.style.cssText = `
        color: #b8b4c9;
        font-size: 15px;
        line-height: 1.7;
        margin-bottom: 25px;
    `;

    const okButton = el('button', '', 'OK');

    okButton.type = 'button';

    okButton.style.cssText = `
        width: 100%;
        padding: 14px;
        border: none;
        border-radius: 12px;
        background: linear-gradient(
            135deg,
            #7c3aed,
            #5b21b6
        );
        color: white;
        font-size: 16px;
        font-weight: 600;
        cursor: pointer;
    `;

    popup.append(
        symbol,
        heading,
        description,
        okButton
    );

    document.body.append(popup);

    // Popup backdrop
    if (!$('#popupStyles')) {

        const style = document.createElement('style');

        style.id = 'popupStyles';

        style.textContent = `
            #messagePopup::backdrop {
                background: rgba(0, 0, 0, 0.75);
                backdrop-filter: blur(8px);
            }

            #messagePopup button:hover {
                filter: brightness(1.15);
            }

            #messagePopup button:focus-visible {
                outline: 2px solid #c4b5fd;
                outline-offset: 4px;
            }
        `;

        document.head.append(style);
    }

    okButton.onclick = () => {
        popup.close();
    };

    popup.addEventListener('close', () => {

        popup.remove();

        if (
            previousFocus &&
            previousFocus.isConnected
        ) {
            previousFocus.focus();
        }

    }, { once: true });

    popup.showModal();

    okButton.focus();

    // Popup animation
    if (!matchMedia(
        '(prefers-reduced-motion: reduce)'
    ).matches) {

        popup.animate([

            {
                opacity: 0,
                transform: 'scale(0.85) translateY(20px)'
            },

            {
                opacity: 1,
                transform: 'scale(1) translateY(0)'
            }

        ], {

            duration: 300,
            easing: 'ease-out'

        });
    }
}

// ========================================
// CONTACT FORM - FORMSPREE
// ========================================

const form = $('#contactform');

const status = $('#formstatus');

const submit = form.querySelector('button');

const configured =
    /^https:\/\/formspree\.io\/f\/[a-zA-Z0-9]+$/
    .test(d.formEndpoint);

status.setAttribute('aria-live', 'polite');

if (!configured) {

    status.textContent =
        'Direct form delivery is not configured yet. Please use the email link to contact me.';
}

// FORM SUBMISSION
form.addEventListener('submit', async e => {

    e.preventDefault();

    // Prevent duplicate submissions
    if (submit.disabled) return;

    // Validate form
    if (!form.reportValidity()) return;

    // Check Formspree configuration
    if (!configured) {

        status.textContent =
            'Email delivery is awaiting setup.';

        showPopup(
            false,
            'Message not sent',
            'Please contact me using the email link.'
        );

        return;
    }

    const payload = new FormData(form);

    // Spam protection
    if (payload.get('_gotcha')) {

        status.textContent =
            'Submission rejected.';

        return;
    }

    // Loading state
    submit.disabled = true;

    submit.textContent = 'Sending…';

    status.style.color = '#a78bfa';

    status.textContent =
        'Sending your message…';

    let success = false;

    try {

        const response = await fetch(

            d.formEndpoint,

            {
                method: 'POST',

                body: payload,

                headers: {
                    Accept: 'application/json'
                }
            }

        );

        if (!response.ok) {

            throw new Error('Delivery failed');

        }

        success = true;

        // SUCCESS MESSAGE
        status.style.color = '#4ade80';

        status.textContent =
            '✓ Message sent successfully!';

        // Clear form fields
        form.reset();

    } catch (error) {

        console.error(
            'Contact form error:',
            error
        );

        // ERROR MESSAGE
        status.style.color = '#f87171';

        status.textContent =
            'Message could not be sent. Please try again.';

    } finally {

        submit.disabled = false;

        submit.textContent =
            'Send message ↗';

    }

    // Show confirmation after submission finishes
    if (success) {

        showPopup(
            true,
            'Message Sent Successfully!',
            "Thank you for reaching out. Your message has been submitted successfully. I'll get back to you soon!"
        );

    } else {

        showPopup(
            false,
            'Message Not Sent',
            'Something went wrong. Please try again or contact me directly through email.'
        );

    }

});