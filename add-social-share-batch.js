// 批量添加社交分享功能脚本
import fs from 'fs';
import path from 'path';

// 游戏页面列表
const gamePages = [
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

// 游戏特定的hashtags
const gameHashtags = {
    'the-freak-circus.html': 'BloodMoneyGames,HorrorGames,FreeGames,TheFreakCircus',
    'flesh-blood-concrete.html': 'BloodMoneyGames,HorrorGames,FreeGames,FleshBloodConcrete',
    'exhibit-of-sorrows.html': 'BloodMoneyGames,HorrorGames,FreeGames,ExhibitOfSorrows',
    'arsonate.html': 'BloodMoneyGames,HorrorGames,FreeGames,Arsonate',
    'the-anchorite.html': 'BloodMoneyGames,HorrorGames,FreeGames,TheAnchorite',
    'alice-is-dead.html': 'BloodMoneyGames,HorrorGames,FreeGames,AliceIsDead',
    'fnaf-pizzeria-simulator.html': 'BloodMoneyGames,HorrorGames,FreeGames,FNAF,PizzeriaSimulator',
    'fran-bow.html': 'BloodMoneyGames,HorrorGames,FreeGames,FranBow',
    'granny-house-escape.html': 'BloodMoneyGames,HorrorGames,FreeGames,GrannyHouseEscape',
    'horror-hospital-escape.html': 'BloodMoneyGames,HorrorGames,FreeGames,HospitalEscape',
    'amnesia-true-subway-horror.html': 'BloodMoneyGames,HorrorGames,FreeGames,Amnesia,SubwayHorror',
    'silent-asylum.html': 'BloodMoneyGames,HorrorGames,FreeGames,SilentAsylum',
    'ghostscape.html': 'BloodMoneyGames,HorrorGames,FreeGames,Ghostscape',
    'fnaf-shooter.html': 'BloodMoneyGames,HorrorGames,FreeGames,FNAF,Shooter',
    'new-testament.html': 'BloodMoneyGames,HorrorGames,FreeGames,NewTestament'
};

// 社交分享HTML模板
const socialShareHTML = `
                    <!-- 社交分享按钮 -->
                    <div class="mt-8">
                        <div class="flex items-center gap-4 mb-4">
                            <h3 class="text-lg font-semibold text-white">Share this game:</h3>
                            <div class="flex gap-3 flex-wrap">
                                <!-- Facebook 分享 -->
                                <button onclick="shareToFacebook()" class="social-share-btn bg-blue-600 hover:bg-blue-700 text-white px-4 py-2 rounded-lg transition-colors flex items-center gap-2">
                                    <svg class="w-5 h-5" fill="currentColor" viewBox="0 0 24 24">
                                        <path d="M24 12.073c0-6.627-5.373-12-12-12s-12 5.373-12 12c0 5.99 4.388 10.954 10.125 11.854v-8.385H7.078v-3.47h3.047V9.43c0-3.007 1.792-4.669 4.533-4.669 1.312 0 2.686.235 2.686.235v2.953H15.83c-1.491 0-1.956.925-1.956 1.874v2.25h3.328l-.532 3.47h-2.796v8.385C19.612 23.027 24 18.062 24 12.073z"/>
                                    </svg>
                                    Facebook
                                </button>
                                
                                <!-- Twitter 分享 -->
                                <button onclick="shareToTwitter()" class="social-share-btn bg-sky-500 hover:bg-sky-600 text-white px-4 py-2 rounded-lg transition-colors flex items-center gap-2">
                                    <svg class="w-5 h-5" fill="currentColor" viewBox="0 0 24 24">
                                        <path d="M23.953 4.57a10 10 0 01-2.825.775 4.958 4.958 0 002.163-2.723c-.951.555-2.005.959-3.127 1.184a4.92 4.92 0 00-8.384 4.482C7.69 8.095 4.067 6.13 1.64 3.162a4.822 4.822 0 00-.666 2.475c0 1.71.87 3.213 2.188 4.096a4.904 4.904 0 01-2.228-.616v.06a4.923 4.923 0 003.946 4.827 4.996 4.996 0 01-2.212.085 4.936 4.936 0 004.604 3.417 9.867 9.867 0 01-6.102 2.105c-.39 0-.779-.023-1.17-.067a13.995 13.995 0 007.557 2.209c9.053 0 13.998-7.496 13.998-13.985 0-.21 0-.42-.015-.63A9.935 9.935 0 0024 4.59z"/>
                                    </svg>
                                    Twitter
                                </button>
                                
                                <!-- Reddit 分享 -->
                                <button onclick="shareToReddit()" class="social-share-btn bg-orange-600 hover:bg-orange-700 text-white px-4 py-2 rounded-lg transition-colors flex items-center gap-2">
                                    <svg class="w-5 h-5" fill="currentColor" viewBox="0 0 24 24">
                                        <path d="M12 0A12 12 0 0 0 0 12a12 12 0 0 0 12 12 12 12 0 0 0 12-12A12 12 0 0 0 12 0zm5.01 4.744c.688 0 1.25.561 1.25 1.249a1.25 1.25 0 0 1-2.498.056l-2.597-.547-.8 3.747c1.824.07 3.48.632 4.674 1.488.308-.309.73-.491 1.207-.491.968 0 1.754.786 1.754 1.754 0 .716-.435 1.333-1.01 1.614a3.111 3.111 0 0 1 .042.52c0 2.694-3.13 4.87-7.004 4.87-3.874 0-7.004-2.176-7.004-4.87 0-.183.015-.366.043-.534A1.748 1.748 0 0 1 4.028 12c0-.968.786-1.754 1.754-1.754.463 0 .898.196 1.207.49 1.207-.883 2.878-1.43 4.744-1.487l.885-4.182a.342.342 0 0 1 .14-.197.35.35 0 0 1 .238-.042l2.906.617a1.214 1.214 0 0 1 1.108-.701zM9.25 12C8.561 12 8 12.562 8 13.25c0 .687.561 1.248 1.25 1.248.687 0 1.248-.561 1.248-1.249 0-.688-.561-1.249-1.249-1.249zm5.5 0c-.687 0-1.248.561-1.248 1.25 0 .687.561 1.248 1.249 1.248.688 0 1.249-.561 1.249-1.249 0-.687-.562-1.249-1.25-1.249zm-5.466 3.99a.327.327 0 0 0-.231.094.33.33 0 0 0 0 .463c.842.842 2.484.913 2.961.913.477 0 2.105-.056 2.961-.913a.361.361 0 0 0 .029-.463.33.33 0 0 0-.464 0c-.547.533-1.684.73-2.512.73-.828 0-1.979-.196-2.512-.73a.326.326 0 0 0-.232-.095z"/>
                                    </svg>
                                    Reddit
                                </button>
                                
                                <!-- WhatsApp 分享 -->
                                <button onclick="shareToWhatsApp()" class="social-share-btn bg-green-600 hover:bg-green-700 text-white px-4 py-2 rounded-lg transition-colors flex items-center gap-2">
                                    <svg class="w-5 h-5" fill="currentColor" viewBox="0 0 24 24">
                                        <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893A11.821 11.821 0 0020.885 3.488"/>
                                    </svg>
                                    WhatsApp
                                </button>
                                
                                <!-- 复制链接 -->
                                <button onclick="copyGameLink()" class="social-share-btn bg-gray-600 hover:bg-gray-700 text-white px-4 py-2 rounded-lg transition-colors flex items-center gap-2">
                                    <svg class="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                        <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M8 16H6a2 2 0 01-2-2V6a2 2 0 012-2h8a2 2 0 012 2v2m-6 12h8a2 2 0 002-2v-8a2 2 0 00-2-2h-8a2 2 0 00-2 2v8a2 2 0 002 2z"/>
                                    </svg>
                                    Copy Link
                                </button>
                            </div>
                        </div>
                    </div>`;

// JavaScript分享功能模板
const socialShareJS = `
        // 社交分享功能
        function getGameInfo() {
            const gameTitle = document.querySelector('h1').textContent.trim();
            const gameDescription = document.querySelector('meta[name="description"]').getAttribute('content');
            const gameUrl = window.location.href;
            const gameImage = document.querySelector('meta[property="og:image"]')?.getAttribute('content') || '';
            
            return {
                title: gameTitle,
                description: gameDescription,
                url: gameUrl,
                image: gameImage
            };
        }

        // Facebook 分享
        function shareToFacebook() {
            const gameInfo = getGameInfo();
            const shareUrl = \`https://www.facebook.com/sharer/sharer.php?u=\${encodeURIComponent(gameInfo.url)}&quote=\${encodeURIComponent(gameInfo.title + ' - ' + gameInfo.description)}\`;
            window.open(shareUrl, '_blank', 'width=600,height=400');
        }

        // Twitter 分享
        function shareToTwitter() {
            const gameInfo = getGameInfo();
            const hashtags = 'BloodMoneyGames,HorrorGames,FreeGames';
            const shareUrl = \`https://twitter.com/intent/tweet?url=\${encodeURIComponent(gameInfo.url)}&text=\${encodeURIComponent(gameInfo.title + ' - ' + gameInfo.description)}&hashtags=\${hashtags}\`;
            window.open(shareUrl, '_blank', 'width=600,height=400');
        }

        // Reddit 分享
        function shareToReddit() {
            const gameInfo = getGameInfo();
            const shareUrl = \`https://reddit.com/submit?url=\${encodeURIComponent(gameInfo.url)}&title=\${encodeURIComponent(gameInfo.title + ' - ' + gameInfo.description)}\`;
            window.open(shareUrl, '_blank', 'width=600,height=400');
        }

        // WhatsApp 分享
        function shareToWhatsApp() {
            const gameInfo = getGameInfo();
            const shareUrl = \`https://wa.me/?text=\${encodeURIComponent(gameInfo.title + ' - ' + gameInfo.description + ' ' + gameInfo.url)}\`;
            window.open(shareUrl, '_blank', 'width=600,height=400');
        }

        // 复制链接
        function copyGameLink() {
            const gameInfo = getGameInfo();
            const shareText = \`\${gameInfo.title}\\n\${gameInfo.description}\\n\${gameInfo.url}\`;
            
            if (navigator.clipboard) {
                navigator.clipboard.writeText(shareText).then(() => {
                    showCopySuccess();
                }).catch(() => {
                    fallbackCopyText(shareText);
                });
            } else {
                fallbackCopyText(shareText);
            }
        }

        // 备用复制方法
        function fallbackCopyText(text) {
            const textArea = document.createElement('textarea');
            textArea.value = text;
            document.body.appendChild(textArea);
            textArea.focus();
            textArea.select();
            try {
                document.execCommand('copy');
                showCopySuccess();
            } catch (err) {
                console.error('复制失败:', err);
            }
            document.body.removeChild(textArea);
        }

        // 显示复制成功提示
        function showCopySuccess() {
            const toast = document.createElement('div');
            toast.className = 'fixed top-4 right-4 bg-green-500 text-white px-6 py-3 rounded-lg shadow-lg z-50 transition-all duration-300';
            toast.innerHTML = \`
                <div class="flex items-center gap-2">
                    <svg class="w-5 h-5" fill="currentColor" viewBox="0 0 20 20">
                        <path fill-rule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clip-rule="evenodd"/>
                    </svg>
                    链接已复制到剪贴板！
                </div>
            \`;
            
            document.body.appendChild(toast);
            
            setTimeout(() => {
                toast.style.opacity = '0';
                toast.style.transform = 'translateX(100%)';
                setTimeout(() => {
                    document.body.removeChild(toast);
                }, 300);
            }, 3000);
        }`;

// CSS样式模板
const socialShareCSS = `
    <style>
        .social-share-btn {
            transition: all 0.3s ease;
            font-size: 14px;
            font-weight: 500;
        }

        .social-share-btn:hover {
            transform: translateY(-2px);
            box-shadow: 0 4px 12px rgba(0, 0, 0, 0.15);
        }

        .social-share-btn:active {
            transform: translateY(0);
        }

        @media (max-width: 640px) {
            .social-share-container .flex {
                flex-wrap: wrap;
            }
            
            .social-share-btn {
                flex: 1;
                min-width: 120px;
                justify-content: center;
            }
        }
    </style>`;

// 修复函数
function addSocialShareToGamePage(filePath) {
    try {
        let content = fs.readFileSync(filePath, 'utf8');
        
        // 检查是否已经有社交分享功能
        if (content.includes('shareToFacebook')) {
            console.log(`⚠️  ${filePath} 已经有社交分享功能，跳过`);
            return;
        }
        
        // 在Play按钮后添加社交分享HTML
        const playButtonPattern = /(<button[^>]*>Play Fullscreen<\/button>\s*<\/div>)/;
        if (playButtonPattern.test(content)) {
            content = content.replace(playButtonPattern, `$1${socialShareHTML}`);
            console.log(`✅ 已为 ${filePath} 添加社交分享HTML`);
        }
        
        // 在现有script标签前添加分享JavaScript
        const scriptPattern = /(<script>\s*\/\/ Toggle fullscreen)/;
        if (scriptPattern.test(content)) {
            content = content.replace(scriptPattern, `${socialShareJS}\n\n    <script>\n        // Toggle fullscreen`);
            console.log(`✅ 已为 ${filePath} 添加社交分享JavaScript`);
        }
        
        // 在</body>前添加CSS样式
        const bodyEndPattern = /(<\/body>)/;
        if (bodyEndPattern.test(content)) {
            content = content.replace(bodyEndPattern, `${socialShareCSS}\n$1`);
            console.log(`✅ 已为 ${filePath} 添加社交分享CSS`);
        }
        
        // 写回文件
        fs.writeFileSync(filePath, content, 'utf8');
        
    } catch (error) {
        console.error(`❌ 修复 ${filePath} 时出错:`, error.message);
    }
}

// 执行修复
console.log('🚀 开始为游戏页面添加社交分享功能...\n');

gamePages.forEach(filePath => {
    if (fs.existsSync(filePath)) {
        addSocialShareToGamePage(filePath);
    } else {
        console.log(`⚠️  文件不存在: ${filePath}`);
    }
});

console.log('\n🎉 社交分享功能添加完成！');
