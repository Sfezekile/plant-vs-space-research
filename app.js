// Single source of truth: cards, modal and thesis all read from this object,
// so the card text and the article can never disagree.
const articles = {
    plants: {
        name: 'Plants',
        img: 'Assets/Sub-Image/Plant-1.png',
        tagline: 'How Earth\'s toughest plants keep photosynthesis running under extreme stress.',
        title: 'Photosynthesis in Extreme Environments',
        thesis: 'Plants on Earth keep photosynthesis running in deserts, mountains and polar regions, and these adaptations show what plants might need to survive beyond Earth.',
        body: [
            'Photosynthesis converts light into chemical energy, and it depends on light, water, carbon dioxide, nutrients and a tolerable temperature. Plants growing in Earth\'s harshest habitats show how far these limits can be pushed, which makes them useful analogues for Mars and the Moon.',
            'At high altitude, UV radiation is intense and air pressure is low. Plants there build up protective pigments and antioxidants that filter harmful UV-B light while still letting useful wavelengths reach the leaf. This is a close parallel to the radiation problem plants would face on worlds without a thick atmosphere.',
            'In deserts, resurrection plants survive drought by drying out almost completely, switching off photosynthesis, and recovering quickly when water returns. Strategies like this matter for space because water would be scarce and supply could be interrupted.',
            'In the Arctic, plants endure months of continuous daylight followed by months of darkness. They adjust their photosynthetic capacity to avoid light damage in summer and conserve energy reserves in winter, a useful model for the long lunar night.'
        ],
        conclusion: 'Plants are active survivors rather than passive responders. Studying how they cope with radiation, drought and extreme light cycles on Earth gives us a realistic starting point for deciding what would have to be engineered, such as shielding, water recycling and lighting, before plants could grow on Mars or the Moon.',
        references: [
            'Krasensky, J., & Jonak, C. (2012). Drought, salt, and temperature stress-induced metabolic rearrangements and regulatory networks. Journal of Experimental Botany, 63(4), 1593-1608.',
            'Mittler, R. (2006). Abiotic stress, the field environment and stress combination. Trends in Plant Science, 11(1), 15-19.',
            'Suzuki, N., Rivero, R. M., Shulaev, V., Blumwald, E., & Mittler, R. (2014). Abiotic and biotic stress combinations. New Phytologist, 203(1), 32-43.',
            'Verslues, P. E., Agarwal, M., Katiyar-Agarwal, S., Zhu, J., & Zhu, J. K. (2006). Methods and concepts in quantifying resistance to drought, salt and freezing, abiotic stresses that affect plant water status. The Plant Journal, 45(4), 523-539.'
        ]
    },
    mars: {
        name: 'Mars',
        img: 'Assets/Sub-Image/Mars-1.png',
        tagline: 'Martian soil holds minerals plants need, but toxic salts and a harsh surface stand in the way.',
        title: 'Martian Soil and Plant Growth',
        thesis: 'Martian regolith contains many minerals plants need, but toxic perchlorates, missing organic matter and a harsh surface mean plants could only grow there in protected, treated systems.',
        body: [
            'Martian regolith is not soil in the Earth sense. It is crushed rock with no living community and very little organic matter. It does contain minerals and nutrients, and growth experiments using Mars soil simulants have shown that some crop plants can germinate and grow in it when water and nutrients are managed carefully.',
            'The main chemical obstacle is perchlorate. NASA\'s Phoenix lander detected these salts in northern polar soil at roughly half a percent by weight. They are toxic to many organisms, so Martian soil would need to be washed or treated before it could support plants.',
            'Organic molecules have been found in ancient Martian mudstones by the Curiosity rover\'s SAM instrument, which supports the idea that early Mars had habitable conditions. This is evidence about the past, not proof that today\'s soil can feed plants.',
            'The surface itself is hostile. Air pressure is under one percent of Earth\'s, temperatures are far below freezing on average, and radiation is high. Plants would need sealed, pressurised and shielded greenhouses, possibly built partly underground, where ice and regolith give protection.'
        ],
        conclusion: 'Mars offers minerals, water ice and some protection below the surface, but growing plants there is an engineering challenge rather than a natural fit. Treating perchlorates, shielding from radiation and controlling pressure and temperature would all be required, and further sampling is needed to confirm how much soil chemistry varies across the planet.',
        references: [
            'Eigenbrode, J. L., Summons, R. E., Steele, A., et al. (2018). Organic matter preserved in 3-billion-year-old mudstones at Gale crater, Mars. Science, 360(6393), 1096-1101.',
            'Grotzinger, J. P., Crisp, J., Vasavada, A. R., et al. (2012). Mars Science Laboratory mission and science investigation. Space Science Reviews, 170, 5-56.',
            'Hecht, M. H., Kounaves, S. P., Quinn, R. C., et al. (2009). Detection of perchlorate and the soluble chemistry of Martian soil at the Phoenix lander site. Science, 325(5936), 64-67.',
            'Wamelink, G. W. W., Frissel, J. Y., Krijnen, W. H. J., Verwoert, M. R., & Goedhart, P. W. (2014). Can plants grow on Mars and the Moon: A growth experiment on Mars and Moon soil simulants. PLoS ONE, 9(8), e103138.'
        ]
    },
    moon: {
        name: 'Moon',
        img: 'Assets/Sub-Image/Moon-1.png',
        tagline: 'Lunar regolith is a poor soil, but local water and oxygen could make plant growth possible.',
        title: 'Lunar Regolith and Plant Growth',
        thesis: 'Lunar regolith is a poor but usable growing medium: with water from polar ice and oxygen from its minerals, plants could be grown in sealed habitats, though they would face soil stress, long nights and radiation.',
        body: [
            'Lunar regolith is a layer of fine, sharp, glassy particles created by billions of years of meteorite impacts. It is a few metres deep in some regions and over ten metres in others. It contains no organic matter and almost no nitrogen, so it would need added nutrients to support plants.',
            'Plants have already been tested in it. In a 2022 experiment, Arabidopsis seeds sprouted in Apollo samples, but the plants grew more slowly and showed stress responses compared with plants grown in simulant, which shows real regolith is a harder medium than the simulants used on Earth.',
            'Water is the key resource. Ice has been detected in permanently shadowed craters near the poles, first by the LCROSS impact experiment and later by orbital instruments. How much is accessible is still uncertain, but it could supply drinking water, irrigation and, through electrolysis, oxygen and hydrogen.',
            'Oxygen makes up about 40-45% of regolith by mass, locked in minerals such as ilmenite. Extracting it supports life support and fuel production. Plants would also face a day-night cycle of about 29.5 Earth days, so they would need artificial lighting or a carefully chosen polar site, plus radiation shielding.'
        ],
        conclusion: 'The Moon is not a natural home for plants, but it is a realistic testing ground. Local water and oxygen reduce what must be shipped from Earth, and its closeness makes it ideal for trialling sealed plant-growth systems before they are attempted on Mars.',
        references: [
            'Anand, M., Crawford, I. A., Balat-Pichelin, M., et al. (2012). A brief review of chemical and mineralogical resources on the Moon and likely initial in situ resource utilization (ISRU) applications. Planetary and Space Science, 74(1), 42-48.',
            'Colaprete, A., Schultz, P., Heldmann, J., et al. (2010). Detection of water in the LCROSS ejecta plume. Science, 330(6003), 463-468.',
            'Li, S., Lucey, P. G., Milliken, R. E., et al. (2018). Direct evidence of surface exposed water ice in the lunar polar regions. PNAS, 115(36), 8907-8912.',
            'Paul, A.-L., Elardo, S. M., & Ferl, R. (2022). Plants grown in Apollo lunar regolith present stress-associated transcriptomes that inform prospects for lunar exploration. Communications Biology, 5, 382.',
            'Schwandt, C., Hamilton, J. A., Fray, D. J., & Crawford, I. A. (2012). The production of oxygen and metal from lunar regolith. Planetary and Space Science, 74(1), 49-56.'
        ]
    }
};

const order = ['plants', 'mars', 'moon'];
const cards = document.querySelectorAll('.card-1, .card-2, .card-3');
const modal = document.getElementById('modal');
const modalTitle = document.getElementById('modal-title');
const modalContent = document.getElementById('modal-content');
const closeBtn = document.getElementById('close-btn');

// Fill every card from the article data and wire up hover + click
cards.forEach((card, i) => {
    const key = order[i];
    const a = articles[key];

    card.querySelector('.card-content').innerHTML = `
        <span>${a.name}</span>
        <p class="card-thesis">${a.tagline}</p>
    `;

    card.addEventListener('mouseenter', () => {
        cards.forEach(c => c.classList.remove('active', 'expanded'));
        card.classList.add('expanded');
    });

    card.addEventListener('click', () => openModal(key, card));
});

// Return to the default state when the mouse leaves the cards
document.querySelector('.container').addEventListener('mouseleave', () => {
    cards.forEach(c => c.classList.remove('active', 'expanded'));
    document.querySelector('.card-1').classList.add('active');
});

function openModal(key, cardElement) {
    const r = cardElement.getBoundingClientRect();
    const w = window.innerWidth;
    const h = window.innerHeight;
    modal.style.setProperty(
        '--clip-start',
        `inset(${(r.top / h) * 100}% ${((w - r.right) / w) * 100}% ${((h - r.bottom) / h) * 100}% ${(r.left / w) * 100}%)`
    );

    const a = articles[key];
    modalTitle.textContent = a.name;
    modalContent.innerHTML = `
        <div class="article-container">
            <h2 class="article-title" style="background-image: url('${a.img}');">${a.title}</h2>
            <p class="article-thesis">${a.thesis}</p>
            <div class="article-body">
                ${a.body.map(p => `<p class="article-paragraph">${p}</p>`).join('')}
            </div>
            <div class="article-conclusion">
                <div class="conclusion-label">Conclusion</div>
                <p>${a.conclusion}</p>
            </div>
            <div class="article-references">
                <h3 class="references-title">References</h3>
                <div class="references-list">
                    ${a.references.map((ref, i) => `<div class="reference-item" data-index="${i + 1}">${ref}</div>`).join('')}
                </div>
            </div>
        </div>
    `;

    modal.scrollTop = 0;
    modal.classList.add('active');
    document.body.style.overflow = 'hidden';
}

function closeModal() {
    modal.classList.add('closing');
    setTimeout(() => {
        modal.classList.remove('active', 'closing');
        document.body.style.overflow = 'auto';
    }, 500);
}

closeBtn.addEventListener('click', closeModal);
modal.addEventListener('click', e => { if (e.target === modal) closeModal(); });
document.addEventListener('keydown', e => {
    if (e.key === 'Escape' && modal.classList.contains('active')) closeModal();
});
