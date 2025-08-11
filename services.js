// script.js
document.addEventListener('DOMContentLoaded', () => {
    const equipmentData = [
         { category: 'Lifting-Material-Handling', imgSrc: 'Our service images/Our product Img/Telescopic Mobile Crane.webp', title: 'Cranes (RT, Crawler)', description: 'Our cranes offer powerful, mobile, and precise lifting solutions, ensuring safe and efficient material movement for construction and industrial projects even in challenging site conditions.' },
         { category: 'Lifting-Material-Handling', imgSrc: 'Our service images/Our product Img/Forklift.webp', title: 'Forklifts (3–50 Ton)', description: 'Reliable and versatile, our forklifts are perfect for transporting, lifting, and stacking heavy loads. Available in multiple capacities, they streamline operations across warehouses, factories, and construction sites.' },

         { category: 'Personnel-Access-Equipment', imgSrc: 'Our service images/Our product Img/Telescopic Boom Lift.webp', title: 'Manlift (22–57 Mtr)', description: 'Designed for safety and reach, our manlifts provide secure access to elevated work areas. Ideal for maintenance, inspection, and construction tasks, they ensure efficiency at every height.' },

         { category: 'Specialized-Transport-Equipment', imgSrc: 'Our service images/Our product Img/Gunite.webp', title: 'Gunite / Shotcrete Machine', description: 'Our shotcrete machines deliver high-velocity concrete spraying for reinforcement and surface protection. Commonly used in tunnels, slope stabilization, and swimming pools, they offer durable and precise application.' },

         { category: 'General-Site-Utility-Equipment', imgSrc: 'Our service images/Our product Img/Dewatering Pumps.webp', title: 'Dewatering Pumps (6”–12”)', description: 'Built for heavy-duty site operations, our dewatering pumps efficiently remove water from flooded or excavated areas. They keep your project running smoothly by preventing delays due to waterlogging.' },

         { category: 'General-Site-Utility-Equipment', imgSrc: 'Our service images/Our product Img/Mobile Lighting Tower.webp', title: 'Tower Lights', description: 'Ensure safe and productive nighttime operations with our portable tower lights. Powerful and reliable, they illuminate construction sites, outdoor projects, and emergency areas with ease.' },

         { category: 'General-Site-Utility-Equipment', imgSrc: 'Our service images/Our product Img/Rotary Screw Air.webp', title: 'Compressors', description: 'Our high-performance compressors provide consistent airflow to power industrial tools and construction equipment. Durable and efficient, they are essential for various on-site applications.' },

         { category: 'General-Site-Utility-Equipment', imgSrc: 'Our service images/Our product Img/Generators.webp', title: 'Generators', description: 'Delivering dependable energy wherever it’s needed, our generators provide both primary and backup power. They ensure uninterrupted operations in remote locations and during power outages.' },
         
         { category: 'Personnel-Access-Equipment', imgSrc: 'Our service images/Our product Img/Scaffolding.webp', title: 'Scaffolding', description: 'Engineered for strength and safety, our modern scaffolding systems offer stable access for construction, repair, and maintenance projects. They meet the highest standards for durability and reliability.' },
        
        { category: 'Specialized-Transport-Equipment', imgSrc: 'Our service images/Our product Img/Lowbed Trailers.webp', title: 'Trailers (Trailers Flatbed,Low Bed, Special 24 Mtr.)', description: 'Heavy-duty lowbed trailers for safe transport of machinery and oversized loads.' },
        { category: 'Specialized-Transport-Equipment', imgSrc: 'Our service images/Our product Img/Diesel.webp', title: 'Diesel Plate Compactor', description: 'Our diesel plate compactors provide powerful and consistent compaction for soil, gravel, and asphalt. Built for durability and high performance, they ensure a stable, even surface, making them ideal for construction, roadwork, and landscaping projects' },
        { category: 'Specialized-Transport-Equipment', imgSrc: 'Our service images/Our product Img/Diesel Generator.webp', title: 'Diesel Generator', description: 'Our diesel generators deliver dependable power for construction, industrial, and backup applications. Designed for fuel efficiency and consistent performance, they ensure uninterrupted operations, even in the most demanding conditions.' },
        { category: 'Specialized-Transport-Equipment', imgSrc: 'Our service images/Our product Img/Double drum 2 ton.webp', title: 'Double drum 2 ton Ruller compactor', description: 'Our double drum 2-ton roller compactors provide smooth, uniform compaction for asphalt, soil, and aggregates. With excellent maneuverability and consistent performance, they ensure superior surface finish for roadwork, parking lots, and construction sites' },
        { category: 'Specialized-Transport-Equipment', imgSrc: 'Our service images/Our product Img/Concrete vibrator.webp', title: 'Concrete vibrator with poker 50/60 mm', description: 'Our concrete vibrator with 50/60 mm poker ensures dense, air-free concrete for maximum strength and durability. Designed for easy handling and consistent performance, it delivers smooth, highquality finishes for slabs, columns, and foundations.' },
        { category: 'Specialized-Transport-Equipment', imgSrc: 'Our service images/Our product Img/Diesel Engine Driven Concrete Vibrator.webp', title: 'Diesel Engine Driven Concrete Vibrator Machine', description: 'Our diesel engine driven concrete vibrator machine delivers powerful, consistent vibrations to eliminate air pockets and ensure dense, durable concrete. Built for heavy-duty performance, it’s ideal for large-scale construction projects and remote job sites.' }


       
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