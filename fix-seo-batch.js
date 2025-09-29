// SEO批量修复脚本
import fs from 'fs';
import path from 'path';

// 游戏页面列表
const gamePages = [
    '10-minutes-till-dawn.html',
    'the-freak-circus.html',
    'flesh-blood-concrete.html',
    'exhibit-of-sorrows.html',
    'arsonate.html',
    'the-anchorite.html',
    'alice-is-dead.html',
    'fnaf-pizzeria-simulator.html',
    'fran-bow.html',
    'granny-house-escape.html',
    'horror-hospital-escape.html',
    'amnesia-true-subway-horror.html',
    'silent-asylum.html',
    'ghostscape.html',
    'fnaf-shooter.html',
    'new-testament.html'
];

// 游戏关键词映射
const gameKeywords = {
    '10-minutes-till-dawn.html': '10 minutes till dawn, survival horror, blood money games, horror games online, 10 minutes till dawn free',
    'the-freak-circus.html': 'the freak circus, horror games, blood money games, circus horror, freak circus online',
    'flesh-blood-concrete.html': 'flesh blood concrete, horror games, blood money games, survival horror, concrete horror',
    'exhibit-of-sorrows.html': 'exhibit of sorrows, horror games, blood money games, sorrows horror, exhibit horror',
    'arsonate.html': 'arsonate, horror games, blood money games, arson horror, arsonate online',
    'the-anchorite.html': 'the anchorite, horror games, blood money games, anchorite horror, religious horror',
    'alice-is-dead.html': 'alice is dead, horror games, blood money games, alice horror, dead alice',
    'fnaf-pizzeria-simulator.html': 'fnaf pizzeria simulator, five nights at freddys, horror games, blood money games, fnaf simulator',
    'fran-bow.html': 'fran bow, horror games, blood money games, fran bow online, psychological horror',
    'granny-house-escape.html': 'granny house escape, horror games, blood money games, granny escape, house escape',
    'horror-hospital-escape.html': 'horror hospital escape, horror games, blood money games, hospital horror, escape games',
    'amnesia-true-subway-horror.html': 'amnesia true subway horror, horror games, blood money games, subway horror, amnesia horror',
    'silent-asylum.html': 'silent asylum, horror games, blood money games, asylum horror, silent horror',
    'ghostscape.html': 'ghostscape, horror games, blood money games, ghost horror, landscape horror',
    'fnaf-shooter.html': 'fnaf shooter, five nights at freddys shooter, horror games, blood money games, fnaf shooting',
    'new-testament.html': 'new testament, horror games, blood money games, religious horror, testament horror'
};

// 修复函数
function fixGamePageSEO(filePath) {
    try {
        let content = fs.readFileSync(filePath, 'utf8');
        
        // 检查是否已有keywords标签
        if (!content.includes('meta name="keywords"')) {
            // 添加keywords标签
            const keywords = gameKeywords[path.basename(filePath)] || 'horror games, blood money games, online games';
            const keywordsTag = `    <meta name="keywords" content="${keywords}">\n`;
            
            // 在description后插入keywords
            content = content.replace(
                /(<meta name="description"[^>]*>)/,
                `$1\n${keywordsTag}`
            );
            
            console.log(`✅ 已为 ${filePath} 添加keywords标签`);
        }
        
        // 检查是否已有结构化数据
        if (!content.includes('application/ld+json')) {
            const gameName = path.basename(filePath, '.html').replace(/-/g, ' ').replace(/\b\w/g, l => l.toUpperCase());
            const structuredData = `    <!-- Structured Data -->
    <script type="application/ld+json">
    {
        "@context": "https://schema.org",
        "@type": "VideoGame",
        "name": "${gameName}",
        "description": "Play ${gameName} online for free at Blood Money Games. Experience the ultimate horror gaming experience.",
        "url": "https://blood-money.top/${path.basename(filePath)}",
        "genre": "Horror",
        "gamePlatform": "Web Browser",
        "offers": {
            "@type": "Offer",
            "price": "0",
            "priceCurrency": "USD"
        },
        "publisher": {
            "@type": "Organization",
            "name": "Blood Money Games",
            "url": "https://blood-money.top/"
        }
    }
    </script>
    
`;
            
            // 在favicon后插入结构化数据
            content = content.replace(
                /(<link rel="icon"[^>]*>)/,
                `$1\n${structuredData}`
            );
            
            console.log(`✅ 已为 ${filePath} 添加结构化数据`);
        }
        
        // 写回文件
        fs.writeFileSync(filePath, content, 'utf8');
        
    } catch (error) {
        console.error(`❌ 修复 ${filePath} 时出错:`, error.message);
    }
}

// 执行修复
console.log('🚀 开始批量修复游戏页面SEO...\n');

gamePages.forEach(filePath => {
    if (fs.existsSync(filePath)) {
        fixGamePageSEO(filePath);
    } else {
        console.log(`⚠️  文件不存在: ${filePath}`);
    }
});

console.log('\n🎉 批量SEO修复完成！');
