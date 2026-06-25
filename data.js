const profile = {
    name: "Tạp hóa GenZ",
    avatar: "https://p16-common-sign.tiktokcdn.com/tos-alisg-avt-0068/f5db17833e5c0055d0ae0fa9d03f4597~tplv-tiktokx-cropcenter:1080:1080.jpeg?dr=14579&refresh_token=15a79197&x-expires=1782262800&x-signature=3fDDq28UP3bBU4eFEDvUMTdcWJs%3D&t=4d5b0474&ps=13740610&shp=a5d48078&shcp=81f88b70&idc=my2",
    bio: "📍 Tất tần tật bảo bối mình tâm đắc nằm ở đây ✨",
    socials: [
        {
            icon: "fa-brands fa-tiktok",
            link: "#"
        },
        // Nếu muốn thêm Facebook, Instagram thì bỏ comment bên dưới:
        // {
        //     icon: "fa-brands fa-facebook",
        //     link: "https://facebook.com/..."
        // }
    ]
};

// data.js
// data.js
const products = [
    {
        id: 12,
        order: 1, 
        title: "Áo lót đệm mỏng thoải mái (Ví dụ)",
        image: "https://down-vn.img.susercontent.com/file/sg-11134201-821er-mgsdvhuzthcaf1.webp",
        link: "https://shopee.vn/ao-lot-example",
        badge: {
            text: "HOT DEAL",
            color: "bg-red-500" 
        }
    },
    {
        id: 11,
        order: 2, 
        title: "XIXITIAO Dép Giữ Ấm Đầu Gấu Lông Nữ Đế Dày Nhà Thoải Mái",
        image: "https://down-vn.img.susercontent.com/file/sg-11134201-7rffu-m9pbndzi570gf3.webp",
        link: "https://shopee.vn/dep-long-gau-example",
        badge: null 
    },
    {
        id: 10,
        order: null, 
        title: "Bao lì xì nhũ lấp lánh 2026",
        image: "https://down-vn.img.susercontent.com/file/vn-11134207-820l4-mi6stsxadfy9ac.webp", 
        link: "https://shopee.vn/bao-li-xi-example",
        badge: {
            text: "FREE SHIPPING",
            color: "bg-green-500" 
        }
    },
    {
        id: 9,
        order: null, 
        title: "Áo lót đệm mỏng thoải mái (Ví dụ)",
        image: "https://down-vn.img.susercontent.com/file/sg-11134201-821er-mgsdvhuzthcaf1.webp",
        link: "https://shopee.vn/ao-lot-example",
        badge: {
            text: "HOT DEAL",
            color: "bg-red-500" 
        }
    },
    {
        id: 8,
        order: null, 
        title: "XIXITIAO Dép Giữ Ấm Đầu Gấu Lông Nữ Đế Dày Nhà Thoải Mái",
        image: "https://down-vn.img.susercontent.com/file/sg-11134201-7rffu-m9pbndzi570gf3.webp",
        link: "https://shopee.vn/dep-long-gau-example",
        badge: null 
    },
    {
        id: 7,
        order: null, 
        title: "Bao lì xì nhũ lấp lánh 2026",
        image: "https://down-vn.img.susercontent.com/file/vn-11134207-820l4-mi6stsxadfy9ac.webp", 
        link: "https://shopee.vn/bao-li-xi-example",
        badge: {
            text: "FREE SHIPPING",
            color: "bg-green-500" 
        }
    },
    {
        id: 6,
        order: null, 
        title: "Áo lót đệm mỏng thoải mái (Ví dụ)",
        image: "https://down-vn.img.susercontent.com/file/sg-11134201-821er-mgsdvhuzthcaf1.webp",
        link: "https://shopee.vn/ao-lot-example",
        badge: {
            text: "HOT DEAL",
            color: "bg-red-500" 
        }
    },
    {
        id: 5,
        order: null, 
        title: "XIXITIAO Dép Giữ Ấm Đầu Gấu Lông Nữ Đế Dày Nhà Thoải Mái",
        image: "https://down-vn.img.susercontent.com/file/sg-11134201-7rffu-m9pbndzi570gf3.webp",
        link: "https://shopee.vn/dep-long-gau-example",
        badge: null 
    },
    {
        id: 4,
        order: null, 
        title: "Bao lì xì nhũ lấp lánh 2026",
        image: "https://down-vn.img.susercontent.com/file/vn-11134207-820l4-mi6stsxadfy9ac.webp", 
        link: "https://shopee.vn/bao-li-xi-example",
        badge: {
            text: "FREE SHIPPING",
            color: "bg-green-500" 
        }
    },
    {
        id: 3,
        order: null, 
        title: "Áo lót đệm mỏng thoải mái (Ví dụ)",
        image: "https://down-vn.img.susercontent.com/file/sg-11134201-821er-mgsdvhuzthcaf1.webp",
        link: "https://shopee.vn/ao-lot-example",
        badge: {
            text: "HOT DEAL",
            color: "bg-red-500" 
        }
    },
    {
        id: 2,
        order: null, 
        title: "XIXITIAO Dép Giữ Ấm Đầu Gấu Lông Nữ Đế Dày Nhà Thoải Mái",
        image: "https://down-vn.img.susercontent.com/file/sg-11134201-7rffu-m9pbndzi570gf3.webp",
        link: "https://shopee.vn/dep-long-gau-example",
        badge: null 
    },
    {
        id: 1,
        order: null, 
        title: "Bao lì xì nhũ lấp lánh 2026",
        image: "https://down-vn.img.susercontent.com/file/vn-11134207-820l4-mi6stsxadfy9ac.webp", 
        link: "https://shopee.vn/bao-li-xi-example",
        badge: {
            text: "FREE SHIPPING",
            color: "bg-green-500" 
        }
    }
];