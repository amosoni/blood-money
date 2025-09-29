// Game data for generating individual pages
const gamesData = {
    '10-minutes-till-dawn': {
        name: '10 Minutes Till Dawn',
        description: 'Survive the night in this intense survival horror game. Can you make it till dawn? Experience the ultimate test of survival skills as you fight against time and terrifying creatures in this blood-pumping adventure.',
        category: 'Survival Horror',
        url: 'https://html-classic.itch.zone/html/5833734/10MinutesTillDawnWebGL/index.html?v=1732313710',
        image: '10-Minutes-Till-Dawn.png',
        tags: ['HOT']
    },
    'the-freak-circus': {
        name: 'The Freak Circus',
        description: 'Enter a twisted circus where nothing is as it seems. Escape the nightmare! Navigate through a surreal world filled with bizarre creatures and mind-bending puzzles in this psychological horror experience.',
        category: 'Psychological Horror',
        url: 'https://html-classic.itch.zone/html/14081436/index.html',
        image: 'The-Freak-Circus.png',
        tags: ['NEW']
    },
    'flesh-blood-concrete': {
        name: 'Flesh, Blood, & Concrete',
        description: 'Navigate through a brutal urban landscape in this gritty survival game. Experience the harsh reality of urban decay and survival in this intense horror adventure.',
        category: 'Urban Horror',
        url: 'https://kdata1.com/2021/10/flesh-blood-concrete/',
        image: 'Flesh-Blood-Concrete.png',
        tags: []
    },
    'exhibit-of-sorrows': {
        name: 'Exhibit of Sorrows',
        description: 'Explore a mysterious museum filled with dark secrets and haunting exhibits. Uncover the truth behind the cursed artifacts in this atmospheric horror experience.',
        category: 'Mystery Horror',
        url: 'https://uploads.ungrounded.net/alternate/1868000/1868670_alternate_179055_r12.zip/?NewgroundsAPI_PublisherID=1&NewgroundsAPI_SandboxID=68971bbf46985&NewgroundsAPI_SessionID=&NewgroundsAPI_UserName=%26lt%3Bdeleted%26gt%3B&NewgroundsAPI_UserID=0&ng_username=%26lt%3Bdeleted%26gt%3B',
        image: 'Exhibit-of-Sorrows.png',
        tags: []
    },
    'arsonate': {
        name: 'ARSONATE',
        description: 'A dark and intense experience that will test your courage and survival skills. Face the flames of destruction in this action-packed horror adventure.',
        category: 'Action Horror',
        url: 'https://html-classic.itch.zone/html/14304166/ARSONATE%20-%20WEBGL_DEMO%20-%20CURRENT_RELEASE/index.html',
        image: 'ARSONATE.png',
        tags: ['HOT']
    },
    'the-anchorite': {
        name: 'The Anchorite',
        description: 'Dive into a spiritual horror experience that will challenge your beliefs. Explore the depths of faith and fear in this haunting adventure.',
        category: 'Spiritual Horror',
        url: 'https://html-classic.itch.zone/html/12538539/index.html',
        image: 'The-Anchorite.png',
        tags: []
    },
    'alice-is-dead': {
        name: 'Alice is Dead',
        description: 'A twisted take on the classic Alice in Wonderland story. Journey through a dark and twisted version of Wonderland in this psychological horror adventure.',
        category: 'Psychological Horror',
        url: 'https://horrorgames.io/alice-is-dead.embed',
        image: 'Alice-is-Dead.png',
        tags: []
    },
    'fnaf-pizzeria-simulator': {
        name: 'FNaF Pizzeria Simulator',
        description: 'Survive the night at Freddy\'s pizzeria in this terrifying simulator. Manage your pizzeria while avoiding the animatronics in this classic horror experience.',
        category: 'Survival Horror',
        url: 'https://horrorgames.io/freddy-fazbears-pizzeria-simulator.embed',
        image: 'five-nights-at-freddys-pizzeria-simulator.png',
        tags: ['HOT']
    },
    'fran-bow': {
        name: 'Fran Bow',
        description: 'A dark adventure game following a young girl in a twisted world. Help Fran Bow navigate through a surreal and terrifying journey.',
        category: 'Adventure Horror',
        url: 'https://horrorgames.io/fran-bow.embed',
        image: 'fran-bow.png',
        tags: []
    },
    'granny-house-escape': {
        name: 'Granny House Escape',
        description: 'Escape from Granny\'s house in this terrifying survival game. Use stealth and strategy to avoid Granny and escape the haunted house.',
        category: 'Survival Horror',
        url: 'https://horrorgames.io/granny-house-escape.embed',
        image: 'granny-house-escape.png',
        tags: ['HOT']
    },
    'horror-hospital-escape': {
        name: 'Horror Hospital Escape',
        description: 'Navigate through a haunted hospital and escape the horrors within. Survive the medical nightmare in this intense escape game.',
        category: 'Escape Horror',
        url: 'https://horrorgames.io/horror-hospital-escape.embed',
        image: 'Horror-Hospital-Escape.png',
        tags: []
    },
    'amnesia-true-subway-horror': {
        name: 'Amnesia True Subway Horror',
        description: 'Experience true horror in the depths of a subway system. Face your fears in the dark underground tunnels.',
        category: 'Psychological Horror',
        url: 'https://horrorgames.io/amnesia-true-subway-horror.embed',
        image: 'amnesia-true-subway-horror.png',
        tags: []
    },
    'silent-asylum': {
        name: 'Silent Asylum',
        description: 'Explore the eerie corridors of a silent asylum. Uncover the dark secrets hidden within the abandoned mental institution.',
        category: 'Exploration Horror',
        url: 'https://horrorgames.io/silent-asylum.embed',
        image: 'Silent-Asylum.png',
        tags: []
    },
    'ghostscape': {
        name: 'Ghostscape',
        description: 'Navigate through a haunted landscape filled with supernatural entities. Experience the terror of the supernatural in this atmospheric horror game.',
        category: 'Supernatural Horror',
        url: 'https://horrorgames.io/ghostscape.embed',
        image: 'ghostscape.png',
        tags: []
    },
    'fnaf-shooter': {
        name: 'FNAF Shooter',
        description: 'Defend yourself against animatronics in this action-packed shooter. Fight back against the mechanical nightmares in this intense action horror game.',
        category: 'Action Horror',
        url: 'https://horrorgames.io/fnaf-shooter.embed',
        image: 'fnaf-shooter.png',
        tags: ['HOT']
    },
    'new-testament': {
        name: 'New Testament',
        description: 'A biblical horror experience that will test your faith. Explore the dark side of religious mythology in this intense horror adventure.',
        category: 'Religious Horror',
        url: 'https://horrorgames.io/new-testament.embed',
        image: 'new-testament.png',
        tags: []
    }
};

// Template for generating game pages
const gamePageTemplate = `<!DOCTYPE html>
<html lang="en">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>GAME_NAME - Blood Money Horror Games</title>
    <meta name="description" content="Play GAME_NAME online for free at Blood Money Games. GAME_DESCRIPTION">
    <meta name="keywords" content="GAME_NAME, blood money game, horror games, GAME_CATEGORY, free online games">
    <meta name="article:tag" content="GAME_TAG_LIST">
    <meta http-equiv="X-Robots-Tag" content="index, follow, max-image-preview:large, max-snippet:-1, max-video-preview:-1">
    <meta name="theme-color" content="#DC2626">
    <meta name="robots" content="index, follow">
    <meta name="author" content="Blood Money Games">
    
    <!-- Open Graph / Facebook -->
    <meta property="og:type" content="website">
    <meta property="og:site_name" content="Blood Money Games">
    <meta property="og:url" content="https://blood-money.top/GAME_SLUG.html">
    <meta property="og:title" content="GAME_NAME - Blood Money Horror Games">
    <meta property="og:description" content="Play GAME_NAME online for free at Blood Money Games. GAME_DESCRIPTION">
    <meta property="og:image" content="https://blood-money.top/images/GAME_IMAGE">

    <!-- Twitter -->
    <meta property="twitter:card" content="summary_large_image">
    <meta property="twitter:url" content="https://blood-money.top/GAME_SLUG.html">
    <meta property="twitter:title" content="GAME_NAME - Blood Money Horror Games">
    <meta property="twitter:description" content="Play GAME_NAME online for free at Blood Money Games. GAME_DESCRIPTION">
    <meta property="twitter:image" content="https://blood-money.top/images/GAME_IMAGE">

    <!-- Canonical URL -->
    <link rel="canonical" href="https://blood-money.top/GAME_SLUG.html">
    
    <!-- Additional SEO Meta Tags -->
    <meta name="googlebot" content="index, follow, max-image-preview:large, max-snippet:-1, max-video-preview:-1">
    <meta name="bingbot" content="index, follow">
    <meta name="language" content="English">
    <meta name="revisit-after" content="1 days">
    <meta name="distribution" content="global">
    <meta name="rating" content="general">
    
    <!-- Favicons -->
    <link rel="icon" type="image/svg+xml" href="data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 100 100'%3E%3Cdefs%3E%3ClinearGradient id='grad' x1='0%25' y1='0%25' x2='100%25' y2='100%25'%3E%3Cstop offset='0%25' style='stop-color:%23DC2626;stop-opacity:1' /%3E%3Cstop offset='50%25' style='stop-color:%23B91C1C;stop-opacity:1' /%3E%3Cstop offset='100%25' style='stop-color:%23991B1B;stop-opacity:1' /%3E%3C/linearGradient%3E%3C/defs%3E%3Crect width='100' height='100' rx='20' fill='url(%23grad)'/%3E%3Ctext x='50' y='65' font-family='Arial, sans-serif' font-size='40' font-weight='bold' text-anchor='middle' fill='white'%3EBM%3C/text%3E%3C/svg%3E">
    
    <!-- Structured Data -->
    <script type="application/ld+json">
    {
        "@context": "https://schema.org",
        "@type": "Game",
        "name": "GAME_NAME",
        "alternateName": "GAME_NAME",
        "description": "GAME_DESCRIPTION",
        "url": "https://blood-money.top/GAME_SLUG.html",
        "genre": ["GAME_CATEGORY", "Horror"],
        "gamePlatform": "Web Browser",
        "operatingSystem": "Any",
        "applicationCategory": "Game",
        "offers": {
            "@type": "Offer",
            "price": "0",
            "priceCurrency": "USD",
            "availability": "https://schema.org/InStock"
        },
        "aggregateRating": {
            "@type": "AggregateRating",
            "ratingValue": "4.5",
            "ratingCount": "1250"
        },
        "image": "https://blood-money.top/images/GAME_IMAGE"
    }
    </script>
    
    <script src="https://cdn.tailwindcss.com"></script>
    <script>
        tailwind.config = {
            theme: {
                extend: {
                    colors: {
                        'apple-gray': {
                            50: '#f9fafb',
                            100: '#f3f4f6',
                            200: '#e5e7eb',
                            300: '#d1d5db',
                            400: '#9ca3af',
                            500: '#6b7280',
                            600: '#4b5563',
                            700: '#374151',
                            800: '#1f2937',
                            900: '#111827'
                        },
                        'apple-blue': {
                            500: '#007AFF',
                            600: '#0056CC',
                            700: '#003D99'
                        },
                        'blood-red': {
                            500: '#DC2626',
                            600: '#B91C1C',
                            700: '#991B1B'
                        }
                    }
                }
            }
        }
    </script>
    <style>
        .hero-title {
            background: linear-gradient(135deg, #ffffff 0%, #f3f4f6 50%, #e5e7eb 100%);
            -webkit-background-clip: text;
            -webkit-text-fill-color: transparent;
            background-clip: text;
            text-shadow: 0 4px 8px rgba(0, 0, 0, 0.3);
            position: relative;
        }
        .hero-title::after {
            content: '';
            position: absolute;
            bottom: -10px;
            left: 50%;
            transform: translateX(-50%);
            width: 80px;
            height: 3px;
            background: linear-gradient(90deg, #DC2626, #B91C1C, #991B1B);
            border-radius: 2px;
        }
        .section-title {
            position: relative;
            display: inline-block;
        }
        .section-title::before {
            content: '';
            position: absolute;
            left: -20px;
            top: 50%;
            transform: translateY(-50%);
            width: 4px;
            height: 40px;
            background: linear-gradient(180deg, #DC2626, #B91C1C);
            border-radius: 2px;
        }
        .logo-text {
            background: linear-gradient(135deg, #DC2626 0%, #B91C1C 50%, #991B1B 100%);
            -webkit-background-clip: text;
            -webkit-text-fill-color: transparent;
            background-clip: text;
            font-weight: 800;
            letter-spacing: -0.02em;
        }
        .game-iframe {
            border-radius: 12px;
            box-shadow: 0 20px 40px -12px rgba(0, 0, 0, 0.15);
        }
    </style>
</head>
<body class="bg-apple-gray-50 text-apple-gray-900">
    <!-- Navigation -->
    <nav class="bg-white/80 backdrop-blur-md border-b border-apple-gray-200 sticky top-0 z-50">
        <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div class="flex justify-between items-center h-16">
                <div class="flex-shrink-0 flex items-center">
                    <div class="w-10 h-10 bg-gradient-to-br from-red-600 to-red-800 rounded-lg flex items-center justify-center mr-3">
                        <span class="text-white font-bold text-lg">BM</span>
                    </div>
                    <a href="index.html" class="text-2xl font-bold logo-text">
                        Blood Money
                    </a>
                </div>
                <div class="hidden md:block">
                    <div class="ml-10 flex items-baseline space-x-8">
                        <a href="index.html" class="text-apple-gray-600 hover:text-apple-blue-500 px-3 py-2 text-sm font-medium transition-colors">Home</a>
                        <a href="games.html" class="text-apple-gray-600 hover:text-apple-blue-500 px-3 py-2 text-sm font-medium transition-colors">All Games</a>
                        <a href="index.html#about" class="text-apple-gray-600 hover:text-apple-blue-500 px-3 py-2 text-sm font-medium transition-colors">About</a>
                        <a href="index.html#contact" class="text-apple-gray-600 hover:text-apple-blue-500 px-3 py-2 text-sm font-medium transition-colors">Contact</a>
                    </div>
                </div>
            </div>
        </div>
    </nav>

    <!-- Breadcrumb -->
    <div class="bg-white border-b border-apple-gray-200 py-3">
        <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <nav class="flex" aria-label="Breadcrumb">
                <ol class="flex items-center space-x-4">
                    <li>
                        <div>
                            <a href="index.html" class="text-gray-400 hover:text-gray-500">
                                <svg class="flex-shrink-0 h-5 w-5" fill="currentColor" viewBox="0 0 20 20">
                                    <path d="M10.707 2.293a1 1 0 00-1.414 0l-7 7a1 1 0 001.414 1.414L4 10.414V17a1 1 0 001 1h2a1 1 0 001-1v-2a1 1 0 011-1h2a1 1 0 011 1v2a1 1 0 001 1h2a1 1 0 001-1v-6.586l.293.293a1 1 0 001.414-1.414l-7-7z"></path>
                                </svg>
                                <span class="sr-only">Home</span>
                            </a>
                        </div>
                    </li>
                    <li>
                        <div class="flex items-center">
                            <svg class="flex-shrink-0 h-5 w-5 text-gray-300" fill="currentColor" viewBox="0 0 20 20">
                                <path fill-rule="evenodd" d="M7.293 14.707a1 1 0 010-1.414L10.586 10 7.293 6.707a1 1 0 011.414-1.414l4 4a1 1 0 010 1.414l-4 4a1 1 0 01-1.414 0z" clip-rule="evenodd"></path>
                            </svg>
                            <a href="games.html" class="ml-4 text-sm font-medium text-gray-500 hover:text-gray-700">All Games</a>
                        </div>
                    </li>
                    <li>
                        <div class="flex items-center">
                            <svg class="flex-shrink-0 h-5 w-5 text-gray-300" fill="currentColor" viewBox="0 0 20 20">
                                <path fill-rule="evenodd" d="M7.293 14.707a1 1 0 010-1.414L10.586 10 7.293 6.707a1 1 0 011.414-1.414l4 4a1 1 0 010 1.414l-4 4a1 1 0 01-1.414 0z" clip-rule="evenodd"></path>
                            </svg>
                            <span class="ml-4 text-sm font-medium text-gray-500" aria-current="page">GAME_NAME</span>
                        </div>
                    </li>
                </ol>
            </nav>
        </div>
    </div>

    <!-- Game Play Section -->
    <section class="py-16 bg-white">
        <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <h2 class="section-title text-3xl font-bold text-center mb-10 text-apple-gray-900">
                Play GAME_NAME Online
            </h2>
            <div class="bg-gray-900 rounded-2xl p-4">
                <div class="aspect-video bg-gray-800 rounded-lg overflow-hidden">
                    <iframe id="gameFrame" src="GAME_URL" class="w-full h-full game-iframe" frameborder="0" allowfullscreen></iframe>
                </div>
            </div>
        </div>
    </section>

    <!-- Game Hero Section -->
    <section class="bg-gradient-to-r from-gray-900 to-gray-800 text-white py-16">
        <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div class="grid md:grid-cols-2 gap-12 items-center">
                <div>
                    <h1 class="hero-title text-4xl md:text-6xl font-black mb-6 tracking-tight">
                        GAME_NAME
                    </h1>
                    <div class="flex flex-wrap gap-2 mb-6">
                        <span class="bg-red-500 text-white px-3 py-1 rounded-full text-sm font-medium">GAME_CATEGORY</span>
                        <span class="bg-gray-600 text-white px-3 py-1 rounded-full text-sm font-medium">Horror</span>
                        <span class="bg-gray-600 text-white px-3 py-1 rounded-full text-sm font-medium">Free to Play</span>
                        GAME_TAGS
                    </div>
                    <p class="text-xl text-gray-300 mb-8">
                        GAME_DESCRIPTION
                    </p>
                    <div class="flex gap-4">
                        <a href="GAME_URL" target="_blank" class="bg-red-500 hover:bg-red-600 text-white px-8 py-3 rounded-lg font-medium transition-colors text-lg">
                            Play Now
                        </a>
                        <button onclick="toggleFullscreen()" class="bg-gray-600 hover:bg-gray-700 text-white px-8 py-3 rounded-lg font-medium transition-colors text-lg">
                            Play Fullscreen
                        </button>
                    </div>
                </div>
                <div class="relative">
                    <img src="images/GAME_IMAGE" alt="GAME_NAME - Blood Money Horror Game" class="w-full h-96 object-cover rounded-2xl shadow-2xl">
                    <div class="absolute inset-0 bg-black bg-opacity-20 rounded-2xl"></div>
                    <div class="absolute inset-0 flex items-center justify-center">
                        <button onclick="toggleFullscreen()" class="bg-red-500 hover:bg-red-600 text-white p-4 rounded-full transition-colors">
                            <svg class="w-8 h-8" fill="currentColor" viewBox="0 0 24 24">
                                <path d="M8 5v14l11-7z"/>
                            </svg>
                        </button>
                    </div>
                </div>
            </div>
        </div>
    </section>

    

    <!-- Game Details Section -->
    <section class="py-16 bg-apple-gray-50">
        <div class="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
            <div class="grid md:grid-cols-2 gap-8">
                <div class="bg-white p-8 rounded-2xl shadow-lg">
                    <h3 class="text-2xl font-bold mb-4 text-apple-gray-900">Game Information</h3>
                    <div class="space-y-4">
                        <div>
                            <h4 class="font-semibold text-apple-gray-900">Genre</h4>
                            <p class="text-apple-gray-600">GAME_CATEGORY, Horror</p>
                        </div>
                        <div>
                            <h4 class="font-semibold text-apple-gray-900">Platform</h4>
                            <p class="text-apple-gray-600">Web Browser (Any Device)</p>
                        </div>
                        <div>
                            <h4 class="font-semibold text-apple-gray-900">Price</h4>
                            <p class="text-apple-gray-600">Free to Play</p>
                        </div>
                        <div>
                            <h4 class="font-semibold text-apple-gray-900">Rating</h4>
                            <div class="flex items-center">
                                <div class="flex text-yellow-400">
                                    <svg class="w-5 h-5 fill-current" viewBox="0 0 20 20">
                                        <path d="M10 15l-5.878 3.09 1.123-6.545L.489 6.91l6.572-.955L10 0l2.939 5.955 6.572.955-4.756 4.635 1.123 6.545z"/>
                                    </svg>
                                    <svg class="w-5 h-5 fill-current" viewBox="0 0 20 20">
                                        <path d="M10 15l-5.878 3.09 1.123-6.545L.489 6.91l6.572-.955L10 0l2.939 5.955 6.572.955-4.756 4.635 1.123 6.545z"/>
                                    </svg>
                                    <svg class="w-5 h-5 fill-current" viewBox="0 0 20 20">
                                        <path d="M10 15l-5.878 3.09 1.123-6.545L.489 6.91l6.572-.955L10 0l2.939 5.955 6.572.955-4.756 4.635 1.123 6.545z"/>
                                    </svg>
                                    <svg class="w-5 h-5 fill-current" viewBox="0 0 20 20">
                                        <path d="M10 15l-5.878 3.09 1.123-6.545L.489 6.91l6.572-.955L10 0l2.939 5.955 6.572.955-4.756 4.635 1.123 6.545z"/>
                                    </svg>
                                    <svg class="w-5 h-5 fill-current" viewBox="0 0 20 20">
                                        <path d="M10 15l-5.878 3.09 1.123-6.545L.489 6.91l6.572-.955L10 0l2.939 5.955 6.572.955-4.756 4.635 1.123 6.545z"/>
                                    </svg>
                                </div>
                                <span class="ml-2 text-apple-gray-600">4.5/5 (1,250 reviews)</span>
                            </div>
                        </div>
                    </div>
                </div>
                <div class="bg-white p-8 rounded-2xl shadow-lg">
                    <h3 class="text-2xl font-bold mb-4 text-apple-gray-900">How to Play</h3>
                    <div class="space-y-4">
                        <div class="flex items-start">
                            <div class="flex-shrink-0 w-8 h-8 bg-red-100 rounded-full flex items-center justify-center mr-3">
                                <span class="text-red-600 font-bold text-sm">1</span>
                            </div>
                            <div>
                                <h4 class="font-semibold text-apple-gray-900">Click Play</h4>
                                <p class="text-apple-gray-600 text-sm">Click the "Play Now" button to start the game</p>
                            </div>
                        </div>
                        <div class="flex items-start">
                            <div class="flex-shrink-0 w-8 h-8 bg-red-100 rounded-full flex items-center justify-center mr-3">
                                <span class="text-red-600 font-bold text-sm">2</span>
                            </div>
                            <div>
                                <h4 class="font-semibold text-apple-gray-900">Use Controls</h4>
                                <p class="text-apple-gray-600 text-sm">Use mouse and keyboard to navigate and interact</p>
                            </div>
                        </div>
                        <div class="flex items-start">
                            <div class="flex-shrink-0 w-8 h-8 bg-red-100 rounded-full flex items-center justify-center mr-3">
                                <span class="text-red-600 font-bold text-sm">3</span>
                            </div>
                            <div>
                                <h4 class="font-semibold text-apple-gray-900">Enjoy</h4>
                                <p class="text-apple-gray-600 text-sm">Immerse yourself in the horror experience</p>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    </section>

    <!-- Related Games Section -->
    <section class="py-16 bg-white">
        <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <h2 class="section-title text-3xl font-bold text-center mb-10 text-apple-gray-900">
                More Horror Games
            </h2>
            <div class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
                <!-- Related games will be populated by JavaScript -->
            </div>
        </div>
    </section>

    <!-- Footer -->
    <footer class="bg-apple-gray-900 text-white py-12">
        <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div class="grid grid-cols-1 md:grid-cols-4 gap-8">
                <div class="col-span-1 md:col-span-2">
                    <div class="flex items-center mb-4">
                        <div class="w-8 h-8 bg-gradient-to-br from-red-600 to-red-800 rounded-lg flex items-center justify-center mr-3">
                            <span class="text-white font-bold text-sm">BM</span>
                        </div>
                        <h3 class="text-2xl font-bold logo-text">
                            Blood Money Games
                        </h3>
                    </div>
                    <p class="text-apple-gray-300 mb-4 max-w-md">
                        Your premier destination for high-quality horror games. Experience intense action, strategic gameplay, and endless entertainment.
                    </p>
                </div>
                <div>
                    <h4 class="text-lg font-semibold mb-4">Games</h4>
                    <ul class="space-y-2 text-apple-gray-300">
                        <li><a href="index.html" class="hover:text-white transition-colors">Blood Money</a></li>
                        <li><a href="games.html" class="hover:text-white transition-colors">All Games</a></li>
                        <li><a href="#new" class="hover:text-white transition-colors">New Releases</a></li>
                        <li><a href="#popular" class="hover:text-white transition-colors">Popular</a></li>
                    </ul>
                </div>
                <div>
                    <h4 class="text-lg font-semibold mb-4">Support</h4>
                    <ul class="space-y-2 text-apple-gray-300">
                        <li><a href="#help" class="hover:text-white transition-colors">Help Center</a></li>
                        <li><a href="index.html#contact" class="hover:text-white transition-colors">Contact Us</a></li>
                        <li><a href="#privacy" class="hover:text-white transition-colors">Privacy Policy</a></li>
                        <li><a href="#terms" class="hover:text-white transition-colors">Terms of Service</a></li>
                    </ul>
                </div>
            </div>
            <div class="border-t border-apple-gray-700 mt-8 pt-8 text-center text-apple-gray-400">
                <p>&copy; 2025 Blood Money Games. All rights reserved.</p>
            </div>
        </div>
    </footer>

    <script>
        // Toggle fullscreen
        function toggleFullscreen() {
            const iframe = document.getElementById('gameFrame');
            if (iframe.requestFullscreen) {
                iframe.requestFullscreen();
            } else if (iframe.webkitRequestFullscreen) {
                iframe.webkitRequestFullscreen();
            } else if (iframe.msRequestFullscreen) {
                iframe.msRequestFullscreen();
            }
        }
    </script>
</body>
</html>`;

// Function to generate a single game page
function generateGamePage(slug, gameData) {
    let pageContent = gamePageTemplate;
    
    // Replace placeholders
    pageContent = pageContent.replace(/GAME_NAME/g, gameData.name);
    pageContent = pageContent.replace(/GAME_DESCRIPTION/g, gameData.description);
    pageContent = pageContent.replace(/GAME_CATEGORY/g, gameData.category);
    pageContent = pageContent.replace(/GAME_URL/g, gameData.url);
    pageContent = pageContent.replace(/GAME_IMAGE/g, gameData.image);
    pageContent = pageContent.replace(/GAME_SLUG/g, slug);
    
    // Generate tags
    let tagsHtml = '';
    gameData.tags.forEach(tag => {
        const tagClass = tag === 'HOT' ? 'bg-orange-500' : 'bg-blue-500';
        tagsHtml += `<span class="${tagClass} text-white px-3 py-1 rounded-full text-sm font-medium">${tag}</span>`;
    });
    pageContent = pageContent.replace(/GAME_TAGS/g, tagsHtml);
    
    return pageContent;
}

// Export for use in other scripts
if (typeof module !== 'undefined' && module.exports) {
    module.exports = { gamesData, generateGamePage };
}

console.log('Game page generator loaded. Use generateGamePage(slug, gameData) to generate individual pages.');
