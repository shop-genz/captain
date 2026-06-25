// app.js
document.addEventListener("DOMContentLoaded", () => {
    // 1. Kiểm tra an toàn: Đảm bảo dữ liệu từ data.js đã được tải
    if (typeof profile === 'undefined' || typeof products === 'undefined') {
        console.error("Lỗi: Không tìm thấy dữ liệu từ data.js!");
        return;
    }

    const profileSection = document.getElementById("profile-section");
    const productList = document.getElementById("product-list");
    const searchInput = document.getElementById("searchInput");

    // 2. Hàm render Profile
    const renderProfile = () => {
        let socialsHTML = "";
        if (profile.socials && profile.socials.length > 0) {
            socialsHTML = `<div class="flex gap-4 mt-2 text-xl">`;
            profile.socials.forEach(social => {
                socialsHTML += `<a href="${social.link}" class="hover:text-gray-300 transition"><i class="${social.icon}"></i></a>`;
            });
            socialsHTML += `</div>`;
        }

        profileSection.innerHTML = `
            <div class="w-20 h-20 rounded-full overflow-hidden border-2 border-white/50 shadow-lg">
                <img src="${profile.avatar}" alt="Avatar" class="w-full h-full object-cover" onerror="this.src='https://ui-avatars.com/api/?name=T+H&background=random'">
            </div>
            <div>
                <h1 class="text-xl font-bold tracking-wide">${profile.name}</h1>
                <p class="text-sm mt-1">${profile.bio}</p>
            </div>
            ${socialsHTML}
        `;
    };

    // 3. Logic Infinite Scroll
    const ITEMS_PER_PAGE = 6; 
    let currentIndex = 0;
    let currentData = []; 

    const loadNextBatch = () => {
        if (currentIndex >= currentData.length) return; 

        let html = "";
        const nextBatch = currentData.slice(currentIndex, currentIndex + ITEMS_PER_PAGE);

        nextBatch.forEach((product, index) => {
            const absoluteIndex = currentIndex + index;
            const isImageLeft = absoluteIndex % 2 === 0;

            const badgeHTML = product.badge 
                ? `<div class="absolute top-3 left-3 text-white text-[10px] sm:text-xs font-bold px-3 py-1.5 rounded-full shadow-md transform -rotate-6 z-10 border border-white/20 ${product.badge.color}">
                        ${product.badge.text}
                   </div>` 
                : "";

            const imageSection = `
                <div class="w-1/2 relative h-full overflow-hidden">
                    <img src="${product.image}" alt="${product.title}" loading="lazy" class="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110">
                    ${badgeHTML}
                    <div class="absolute inset-0 bg-gradient-to-t from-black/5 to-transparent pointer-events-none"></div>
                </div>
            `;

            const textSection = `
                <div class="w-1/2 p-5 flex flex-col justify-center bg-white h-full relative">
                    <h3 class="text-[14px] sm:text-[15px] font-bold text-gray-800 leading-snug break-words line-clamp-3">
                        ${product.title}
                    </h3>
                    <div class="mt-3 flex items-center text-[11px] sm:text-xs font-bold text-gray-500 group-hover:text-rose-500 transition-colors duration-300">
                        XEM NGAY <span class="ml-1 text-base leading-none">&rarr;</span>
                    </div>
                </div>
            `;

            const cardInnerHTML = isImageLeft 
                ? imageSection + textSection 
                : textSection + imageSection;

            html += `
                <a href="${product.link}" class="group block w-full h-40 sm:h-44 flex bg-white rounded-[2rem] overflow-hidden shadow-[0_4px_20px_rgba(0,0,0,0.06)] hover:shadow-[0_8px_30px_rgba(0,0,0,0.15)] transition-all duration-300 hover:-translate-y-1 text-decoration-none">
                    ${cardInnerHTML}
                </a>
            `;
        });

        productList.insertAdjacentHTML('beforeend', html);
        currentIndex += ITEMS_PER_PAGE;
    };

    const initRender = (dataToRender) => {
        productList.innerHTML = ""; 
        currentIndex = 0; 
        
        // --- LOGIC SẮP XẾP ---
        currentData = [...dataToRender].sort((a, b) => {
            // 1. Nếu cả 2 đều có order, ưu tiên số order nhỏ xếp trước
            if (a.order != null && b.order != null) {
                if (a.order !== b.order) return a.order - b.order; 
            }
            // 2. Thằng nào có order thì được đẩy lên trước
            if (a.order != null && b.order == null) return -1;
            if (a.order == null && b.order != null) return 1;
            
            // 3. Nếu cùng null order hoặc trùng order -> Xếp theo ID từ lớn đến nhỏ (mới nhất lên trên)
            return b.id - a.id; 
        });

        if (currentData.length === 0) {
            productList.innerHTML = `<p class="text-center text-white/80 mt-4 text-sm">Không tìm thấy món đồ này gòi 😢</p>`;
            return;
        }

        loadNextBatch(); 
    };

    // 4. Khởi chạy các hàm
    renderProfile();
    initRender(products);

    // 5. Lắng nghe sự kiện tìm kiếm
    searchInput.addEventListener("input", (e) => {
        const searchTerm = e.target.value.toLowerCase().trim();
        const filteredProducts = products.filter(product => 
            product.title.toLowerCase().includes(searchTerm)
        );
        initRender(filteredProducts);
    });

    // 6. Lắng nghe sự kiện cuộn trang (Infinite Scroll)
    window.addEventListener("scroll", () => {
        const scrollPosition = window.innerHeight + window.scrollY;
        // Bắt đầu load thêm khi cách đáy trang 100px
        const threshold = document.body.offsetHeight - 100;

        if (scrollPosition >= threshold) {
            loadNextBatch();
        }
    });
});