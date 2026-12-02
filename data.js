const base='https://github.com/moodlela914/';
const items=[];
function add(name,slug,desc,cat,access='公開',path='',series='',extra=''){items.push({name,slug,desc,cat,access,url:base+slug+path,series,extra})}
add('HTML 簡報建置器','claude-html-slide-builder','將教材轉成 Reveal.js 互動簡報，支援圖片、互動元件及部署。','簡報與影音','公開','/tree/master/skill');
add('課程設計助手','course-design-assassistant','從主題、學習目標或現有教案設計與改善課程。','課程與教案');
items.at(-1).slug='course-design-assistant';items.at(-1).url=base+'course-design-assistant';
add('差異化教材助手','differentiated-materials-assistant','依學生先備知識設計分層任務、學習單與鷹架。','教材與評量');
add('沉浸式教學網站建置','immersive-learning-site-skill','製作 3D、360 度互動教學網站與情境遊戲。','網站與遊戲');
add('探究與事實查核教練','inquiry-fact-check-coach','引導問題探究、查核 AI 內容，設計查證活動或互動網頁。','探究與研究');
add('Padlet 課程編排師','padlet-course-orchestrator','規劃 Padlet 課程看板、視覺素材、互動評量及回饋。','教材與評量');
add('翻頁簡報建置器','page-turn-slide-builder','製作具有翻頁特效、轉場選單及音效的網頁簡報。','簡報與影音');
add('數位與 AI 融入備課助理','RedFlame-AI-Lesson-Planner','依課程條件產出數位與 AI 教學指引教案，供 AntiGravity 使用。','課程與教案');
add('紅焰多範本教案規劃師','RedFlame-Multi-Template-Lesson-Planner','支援數位與 AI 指引及跨領域兩種 Word 教案範本。','課程與教案');
add('紅焰教學影片工作流','redflame-teaching-video-colab','製作 AI 科普或情境短劇，涵蓋分鏡、生成、語音驗收與字幕。','簡報與影音');
add('Scratch AI 教案範本','scratch-ai-lesson-plan-template','依主題產生五年級 Scratch 教案並套用 Word 範本。','課程與教案');
add('學生思考陪練','student-thinking-coach','依學生年齡引導練習、推理、反思與自主學習。','探究與研究');
add('教學夢幻島','teaching-dream-island','依教材建立 3D 課程群島、探索互動、測驗及證書。','網站與遊戲');
add('UbD 跨領域課程設計','ubd-cross-disciplinary-course-design','結合 108 課綱、UbD、PBL 與評分規準設計素養課程。','課程與教案','公開','','','https://github.com/moodlela914/ubd-cross-disciplinary-course-design-skill');
const edu=[
['課程架構師','curriculum-architect','依課綱、目標及先備知識設計課程、教案與評量。','課程與教案'],
['課綱對照師','curriculum-mapper','對照課綱與教材內容。','課程與教案'],
['探究探索師','inquiry-explorer','設計探究活動、問題鏈、證據推理與資訊查證。','探究與研究'],
['教材創作師','material-creator','將課程轉成學習單、簡報、教師手冊與差異化教材。','教材與評量'],
['學習分析師','learning-analyst','分析去識別化作答、作品與迷思概念，提出教學調整。','教材與評量'],
['教師研習導師','teacher-mentor','分析研習需求，設計實作、共備與應用方案。','教師專業'],
['品質守護者','quality-guardian','審核成果的正確性、適齡性、個資與授權。','教師專業'],
['教學世界建構師','world-builder','製作互動網站、360 度情境、SEL 模擬及遊戲。','網站與遊戲'],
['課堂觀察員','classroom-observer','整理觀課紀錄並提供教師回饋。','教師專業'],
['教育資料分析師','education-data-analyst','清理、統計及視覺化匿名教育資料。','探究與研究'],
['教育文獻審查師','education-literature-reviewer','檢索教育文獻並綜整證據。','探究與研究'],
['試題診斷師','item-diagnostics','檢視試題品質及作答統計。','教材與評量'],
['學習遊戲開發師','learning-game-developer','製作操作型互動教學遊戲與單檔網站。','網站與遊戲'],
['簡報設計師','presentation-designer','規劃教學或研習簡報。','簡報與影音'],
['提示詞優化師','prompt-optimizer','診斷提示詞並設計 A/B 測試。','教師專業'],
['教師數位分身','teacher-digital-twin','整理教師個人工作規則與知識資產。','教師專業'],
['教學研究助手','teaching-research-assistant','協助設計行動研究與教學研究。','探究與研究'],
['學習單設計師','worksheet-designer','設計學生學習單與教師答案。','教材與評量'],
['研習需求分析師','workshop-needs-analyst','分析教師問卷開放題與研習需求。','教師專業']];
for(const [name,slug,desc,cat] of edu){add(name,'EDU-FORGE-2030',desc,cat,'公開','/tree/main/.agents/skills/'+slug,'EDU-FORGE-2030');items.at(-1).slug=slug}
add('紅焰 HTML 簡報建置器','hongyan-html-slide-builder','製作紅焰風格的單檔翻頁互動簡報。','簡報與影音','私人');
add('課文沉浸式閱讀遊戲','immersive-text-game','將課文或教材轉成可探索、可互動的 3D 閱讀網站。','網站與遊戲','私人');
add('紅焰教學網頁簡報','redflame-teaching-html-slides','製作或修改繁體中文教學、研習及演講網頁簡報。','簡報與影音','私人');
add('Scratch AI 動畫命題助手','scratch-ai-animation-prompt','製作國小動畫 AI 互動組的命題與程式說明文件。','教材與評量','私人');
add('故事探索闖關遊戲建置器','story-quest-game-builder','依教材、故事及影音素材製作章節式教育闖關網站。','網站與遊戲','私人');
add('納瓦爾寶典知識庫','the-almanack-of-naval-ravikant','運用《納瓦爾寶典》中的財富、判斷、幸福與習慣觀點。','其他知識','私人');
add('AutoIP MV 製作器','autoip-mv-maker','從歌曲規劃及製作 AI 音樂影片，包含分鏡、畫面、剪輯與字幕。','簡報與影音','Fork','/tree/main/skills/autoip-mv-maker');
add('情緒卡點剪輯','autoip-mv-maker','依音樂情緒、人聲與歌詞張力規劃剪輯節奏及轉場。','簡報與影音','Fork','/tree/main/skills/emotional-beat-editing');items.at(-1).slug='emotional-beat-editing';
