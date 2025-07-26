// script.js
document.addEventListener('DOMContentLoaded', () => {
    const equipmentData = [
        { category: 'heavy-vehicle', imgSrc: 'Our service images/Our product Img/Lowbed Trailers.webp', title: 'Lowbed Trailers', description: 'Heavy-duty lowbed trailers for safe transport of machinery and oversized loads.' },
        { category: 'heavy-vehicle', imgSrc: 'Our service images/Our product Img/Flatbed Trailers.webp', title: 'Flatbed Trailers', description: 'Versatile flatbed trailers for transporting heavy loads, machinery, and construction materials.' },
        { category: 'heavy-vehicle', imgSrc: 'Our service images/Our product Img/Mobile Crane.webp', title: 'Mobile Crane', description: 'High-performance mobile cranes for safe and efficient lifting at any site.' },
        { category: 'heavy-vehicle', imgSrc: 'Our service images/Our product Img/Wheel Loaders.webp', title: 'Wheel Loaders', description: 'Efficient wheel loader rentals for construction, roadwork and bulk material movement.' },
        { category: 'heavy-vehicle', imgSrc: 'Our service images/Our product Img/Forklift.webp', title: 'Forklift', description: 'Versatile forklifts for material handling, loading, and warehouse operations' },
        { category: 'excavators', imgSrc: 'Our service images/Our product Img/Excavators.webp', title: 'Excavators', description: 'Powerful excavators for digging, trenching, and heavy-duty earthworks' },
        { category: 'excavators', imgSrc: 'Our service images/Our product Img/Excavator.webp', title: 'Hitachi Excavator', description: 'From digging to backfilling — reliable earthworks for all types of construction projects.' },
        { category: 'water-tanker', imgSrc: 'Our service images/Our product Img/salt_water_tanker.webp', title: 'Salt Water Tanker', description: 'Non - Drinking Water. Reliable salt water supply for construction, cooling, and industrial use.' },
        { category: 'water-tanker', imgSrc: 'Our service images/Our product Img/sweet_water_tanker.webp', title: 'Sweet Water Tanker', description: 'Drinking Water. Fresh potable water delivered on time perfect for camps, sites, and emergency needs.' },
        { category: 'water-tanker', imgSrc: 'Our service images/Our product Img/diesel_Tanker.webp', title: 'Drainage Water Tanker', description: 'Drainage Water. Efficient drainage water removal for construction sites and industrial areas.' },
        { category: 'other-equipment', imgSrc: 'Our service images/Our product Img/Telescopic Mobile Crane.webp', title: 'Telescopic Mobile Crane', description: 'Heavy construction equipment designed for lifting and moving heavy loads' },
        { category: 'other-equipment', imgSrc: 'Our service images/Our product Img/Telescopic Boom Lift.webp', title: 'Telescopic Boom Lift', description: 'Provide temporary access for people or equipment to inaccessible areas, typically at height.' },
        { category: 'other-equipment', imgSrc: 'Our service images/Our product Img/Mobile Lighting Tower.webp', title: 'Mobile Lighting Tower', description: 'Equipped with multiple high-intensity lights, often LEDs, mounted on a telescopic' },
        { category: 'other-equipment', imgSrc: 'Our service images/Our product Img/Dewatering Pumps.webp', title: 'Dewatering Pumps', description: 'Specialized pumps used in construction to remove unwanted water from excavations.' },
        { category: 'other-equipment', imgSrc: 'Our service images/Our product Img/Rotary Screw Air.webp', title: 'Rotary Screw Air', description: 'Designed for continuous, reliable operation in various industrial applications.' },
        { category: 'other-equipment', imgSrc: 'Our service images/Our product Img/Scaffolding.webp', title: 'Scaffolding', description: 'Large-scale construction scaffolding system' },
        { category: 'other-equipment', imgSrc: 'Our service images/Our product Img/Black Sand.webp', title: 'Black Sand', description: 'Washed black sand suitable for backfilling paving, and landscaping projects' },
        { category: 'other-equipment', imgSrc: 'Our service images/Our product Img/White Sand.webp', title: 'White Sand', description: 'High-quality white sand for smooth plastering and decorative use in construction' },
        { category: 'other-equipment', imgSrc: 'Our service images/Our product Img/Red Dune Sand.webp', title: 'Red Dune Sand', description: 'Natural red dune sand ideal for backfilling, landscaping and groundwork.' },
        { category: 'other-equipment', imgSrc: 'Our service images/Our product Img/Crushed Aggregates.webp', title: 'Crushed Aggregates', description: 'Durable crushed aggregate ideal for road base, construction and concrete works' },
        { category: 'other-equipment', imgSrc: 'Our service images/Our product Img/BackFilling Sand.webp', title: 'BackFilling Sand', description: 'Clean, compactable sand ideal for backfilling foundations trenches, and site leveling' }
    ];

    const filterLinks = document.querySelectorAll('.filter-link');
    const gridContainer = document.querySelector('.container2');

    function renderCards(items) {
        gridContainer.innerHTML = '';
        for (const item of items) {
            const cardHTML = `
                <article class="product-card" data-aos="fade-up">
                    <img class="product-image" src="${item.imgSrc}" alt="${item.title}">
                    <div class="product-content">
                        <h2 class="card-title">${item.title}</h2>
                        <p class="card-description">${item.description}</p>
                        <a href="./contacts.html" class="enquire-btn">Enquire</a>
                    </div>
                </article>
            `;
            gridContainer.innerHTML += cardHTML;
        }
        if (typeof AOS !== 'undefined') {
            setTimeout(() => AOS.refresh(), 50);
        }
    }

    filterLinks.forEach(link => {
        link.addEventListener('click', function (event) {
            event.preventDefault();
            const serviceCard = this.querySelector('.service-card1');
            const filterValue = this.dataset.filter;
            const isAlreadyActive = serviceCard.classList.contains('active');

            document.querySelectorAll('.service-card1').forEach(card => card.classList.remove('active'));

            if (isAlreadyActive) {
                renderCards(equipmentData);
            } else {
                serviceCard.classList.add('active');
                const filteredItems = equipmentData.filter(item => item.category === filterValue);
                renderCards(filteredItems);
            }
        });
    });

    renderCards(equipmentData);

    if (typeof AOS !== 'undefined') {
        AOS.init({ duration: 800, once: true });
    }

    // --- Scroll to Top Button Logic ---
    const scrollTopBtn = document.getElementById('scrollTopBtn');

    if (scrollTopBtn) {
        // Show or hide the button based on scroll position
        window.onscroll = () => {
            if (document.body.scrollTop > 300 || document.documentElement.scrollTop > 300) {
                scrollTopBtn.classList.add('visible');
            } else {
                scrollTopBtn.classList.remove('visible');
            }
        };

        // Scroll smoothly to the top when the button is clicked
        scrollTopBtn.addEventListener('click', () => {
            window.scrollTo({
                top: 0,
                behavior: 'smooth'
            });
        });
    }
});