let currentCard = 0;

// Mảng từ vựng
const flashcards = [
    // ------ Nhóm 1 ------
    { question: "子供", answer: "Trẻ em – こども", example: "子供が公園で遊んでいます。 (Trẻ con đang chơi ở công viên.)" },
    { question: "国", answer: "Đất nước – くに", example: "私はベトナムの国から来ました。 (Tôi đến từ Việt Nam.)" },
    { question: "私", answer: "Tôi – わたし", example: "私は日本語を勉強しています。 (Tôi đang học tiếng Nhật.)" },
    { question: "名前", answer: "Tên – なまえ", example: "あなたの名前は何ですか？ (Tên bạn là gì?)" },

    { question: "日本語", answer: "Tiếng Nhật – にほんご", example: "日本語は面白いです。 (Tiếng Nhật thú vị.)" },
    { question: "父", answer: "Cha – ちち", example: "父は会社で働いています。 (Ba tôi làm việc ở công ty.)" },
    { question: "母", answer: "Mẹ – はは", example: "母は料理が上手です。 (Mẹ tôi nấu ăn giỏi.)" },
    { question: "日本", answer: "Nhật Bản – にほん", example: "日本はとても安全な国です。 (Nhật Bản là đất nước rất an toàn.)" },

    // ------ Nhóm 2 ------
    { question: "水", answer: "Nước – みず", example: "水を飲みたいです。 (Tôi muốn uống nước.)" },
    { question: "肉", answer: "Thịt – にく", example: "肉をよく食べます。 (Tôi hay ăn thịt.)" },
    { question: "食べる", answer: "Ăn – たべる", example: "魚を食べます。 (Tôi ăn cá.)" },
    { question: "飲む", answer: "Uống – のむ", example: "コーヒーを飲みます。 (Tôi uống cà phê.)" },
    { question: "魚", answer: "Cá – さかな", example: "魚が好きです。 (Tôi thích cá.)" },
    { question: "好き", answer: "Thích – すき", example: "音楽が好きです。 (Tôi thích âm nhạc.)" },

    // ------ Nhóm 3 ------
    { question: "家", answer: "Nhà – いえ", example: "私の家は大阪にあります。 (Nhà tôi ở Osaka.)" },
    { question: "新しい", answer: "Mới – あたらしい", example: "新しい家を買いました。 (Tôi đã mua một căn nhà mới.)" },
    { question: "広い", answer: "Rộng – ひろい", example: "この部屋は広いです。 (Căn phòng này rộng.)" },
    { question: "古い", answer: "Cũ – ふるい", example: "古い本があります。 (Tôi có cuốn sách cũ.)" },

    // ------ Nhóm 4 ------
    { question: "後ろ", answer: "Đằng sau – うしろ", example: "後ろを見てください。 (Hãy nhìn phía sau.)" },
    { question: "上", answer: "Trên – うえ", example: "棚の上にあります。 (Nó ở trên kệ.)" },
    { question: "左", answer: "Trái – ひだり", example: "左に曲がってください。 (Rẽ trái.)" },
    { question: "右", answer: "Phải – みぎ", example: "右へ行きます。 (Đi sang phải.)" },
    { question: "横", answer: "Bên cạnh – よこ", example: "横に友だちがいます。 (Có bạn tôi ở cạnh.)" },
    { question: "下", answer: "Dưới – した", example: "机の下です。 (Ở dưới bàn.)" },
    { question: "前", answer: "Trước – まえ", example: "駅の前です。 (Ở trước ga.)" },

    { question: "～年", answer: "Năm – ～ねん", example: "2025年に日本へ行きます。 (Năm 2025 tôi sẽ đi Nhật.)" },
    { question: "日曜日", answer: "Chủ nhật – にちようび", example: "日曜日に休みます。 (Tôi nghỉ vào Chủ nhật.)" },
    { question: "水曜日", answer: "Thứ tư – すいようび", example: "水曜日にテストがあります。 (Thứ tư có kiểm tra.)" },
    { question: "火曜日", answer: "Thứ ba – かようび", example: "火曜日に会社へ行きます。 (Thứ ba tôi đi làm.)" },
    { question: "木曜日", answer: "Thứ năm – もくようび", example: "木曜日は忙しいです。 (Thứ năm bận.)" },
    { question: "土曜日", answer: "Thứ bảy – どようび", example: "土曜日に買い物します。 (Thứ bảy đi mua sắm.)" },
    { question: "金曜日", answer: "Thứ sáu – きんようび", example: "金曜日は飲み会です。 (Thứ sáu có tiệc.)" },
    { question: "月曜日", answer: "Thứ hai – げつようび", example: "月曜日は仕事の始まりです。 (Thứ hai là ngày bắt đầu công việc.)" },
    { question: "～曜日", answer: "Thứ – ～ようび", example: "何曜日ですか？ (Hôm nay là thứ mấy?)" },

    { question: "朝", answer: "Buổi sáng – あさ", example: "朝ごはんを食べます。 (Tôi ăn sáng.)" },
    { question: "昼", answer: "Buổi trưa – ひる", example: "昼ごはんを食べます。 (Tôi ăn trưa.)" },
    { question: "～枚", answer: "Tấm / miếng – ～まい", example: "紙を３枚ください。 (Cho tôi 3 tờ giấy.)" },
    { question: "夜", answer: "Buổi tối – よる", example: "夜は静かです。 (Ban đêm yên tĩnh.)" },
    { question: "～時", answer: "Giờ – ～じ", example: "８時に起きます。 (Tôi dậy lúc 8 giờ.)" },
    { question: "～分", answer: "Phút – ～ふん / ぷん", example: "５分待ってください。 (Hãy đợi 5 phút.)" },

    { question: "読む", answer: "Đọc – よむ", example: "本を読みます。 (Tôi đọc sách.)" },
    { question: "聞く", answer: "Nghe – きく", example: "音楽を聞きます。 (Tôi nghe nhạc.)" },
    { question: "見る", answer: "Xem – みる", example: "映画を見ます。 (Tôi xem phim.)" },
    { question: "友だち", answer: "Bạn bè – ともだち", example: "友だちに会います。 (Tôi gặp bạn.)" },
    { question: "何", answer: "Cái gì – なに", example: "これは何ですか？ (Cái này là gì?)" },
    { question: "近く", answer: "Gần – ちかく", example: "家の近くです。 (Gần nhà tôi.)" },
    { question: "同じ", answer: "Giống – おなじ", example: "同じクラスです。 (Cùng lớp.)" },

    // ------ Nhóm 5 ------
    { question: "今日", answer: "Hôm nay – きょう", example: "今日は暑いです。 (Hôm nay nóng.)" },
    { question: "今", answer: "Bây giờ – いま", example: "今行きます。 (Tôi đi ngay.)" },
    { question: "今週", answer: "Tuần này – こんしゅう", example: "今週は忙しいです。 (Tuần này bận.)" },
    { question: "今度", answer: "Lần tới – こんど", example: "今度会いましょう。 (Lần tới gặp nhé.)" },
    { question: "先週", answer: "Tuần trước – せんしゅう", example: "先週の土曜日に兄と公園でテニスをしました。 (Vào thứ 7 tuần trước, tôi đã chơi Tenis cùng với anh trai ở công viên.)" },

    { question: "北", answer: "Bắc – きた", example: "日本の北は寒いです。 (Miền bắc Nhật rất lạnh.)" },
    { question: "南", answer: "Nam – みなみ", example: "南の島へ行きたい。 (Tôi muốn đi đảo phía nam.)" },
    { question: "西", answer: "Tây – にし", example: "西の空がきれいです。 (Trời phía tây đẹp.)" },
    { question: "東", answer: "Đông – ひがし", example: "東に駅があります。 (Phía đông có nhà ga.)" },

    { question: "車", answer: "Xe hơi – くるま", example: "車を運転します。 (Tôi lái xe.)" },
    { question: "会社", answer: "Công ty – かいしゃ", example: "会社へ行きます。 (Tôi đi làm.)" },

    { question: "来る", answer: "Đến – くる", example: "友だちが来ます。 (Bạn tôi sẽ đến.)" },
    { question: "行く", answer: "Đi – いく", example: "学校へ行きます。 (Tôi đi học.)" },
    { question: "乗る", answer: "Lên xe – のる", example: "電車に乗ります。 (Tôi lên tàu điện.)" },

    // ------ Nhóm 6 ------
    { question: "大きい", answer: "To – おおきい", example: "大きい家です。 (Nhà to.)" },
    { question: "小さい", answer: "Nhỏ – ちいさい", example: "小さいかばんです。 (Túi nhỏ.)" },
    { question: "高い", answer: "Cao / đắt – たかい", example: "この店は高いです。 (Cửa hàng này đắt.)" },
    { question: "低い", answer: "Thấp – ひくい", example: "声が低いです。 (Giọng thấp.)" },

    { question: "入口", answer: "Lối vào – いりぐち", example: "入口はこちらです。 (Lối vào ở đây.)" },
    { question: "出口", answer: "Lối ra – でぐち", example: "出口はあちらです。 (Lối ra ở đằng kia.)" },
    { question: "２階", answer: "Tầng 2 – にかい", example: "２階にトイレがあります。 (Nhà vệ sinh ở tầng 2.)" },

    { question: "押す", answer: "Đẩy – おす", example: "ドアを押してください。 (Hãy đẩy cửa.)" },
    { question: "引く", answer: "Kéo – ひく", example: "ドアを引いてください。 (Hãy kéo cửa.)" },
    { question: "安い", answer: "Rẻ – やすい", example: "この店は安いです。 (Cửa hàng này rẻ.)" },

    // ------ Nhóm 7 ------
    { question: "一", answer: "1 – いち", example: "一つください。 (Cho tôi một cái.)" },
    { question: "二", answer: "2 – に", example: "二人います。 (Có hai người.)" },
    { question: "三", answer: "3 – さん", example: "三時です。 (Ba giờ.)" },
    { question: "五", answer: "5 – ご", example: "五本買いました。 (Tôi mua 5 chai.)" },
    { question: "四", answer: "4 – よん／し", example: "四枚あります。 (Có bốn tờ.)" },
    { question: "七", answer: "7 – なな／しち", example: "七日です。 (Ngày 7.)" },
    { question: "六", answer: "6 – ろく", example: "六つあります。 (Có sáu cái.)" },
    { question: "八", answer: "8 – はち", example: "八人です。 (8 người.)" },
    { question: "十", answer: "10 – じゅう", example: "十円です。 (10 yên.)" },
    { question: "九", answer: "9 – きゅう", example: "九時です。 (9 giờ.)" },
    { question: "千", answer: "1.000 – せん", example: "千円です。 (1.000 yên.)" },
    { question: "万", answer: "10.000 – まん", example: "一万円です。 (10.000 yên.)" },
    { question: "百", answer: "100 – ひゃく", example: "百円です。 (100 yên.)" },

    { question: "休み", answer: "Nghỉ – やすみ", example: "明日は休みです。 (Ngày mai nghỉ.)" },
    { question: "買います", answer: "Mua – かいます", example: "りんごを買います。 (Tôi mua táo.)" },
    { question: "映画", answer: "Phim – えいが", example: "映画を見ます。 (Tôi xem phim.)" },
    { question: "勉強", answer: "Học – べんきょう", example: "日本語を勉強します。 (Tôi học tiếng Nhật.)" },
    { question: "～円", answer: "Yên – ～えん", example: "100円です。 (100 yên.)" },

    // ------ Nhóm cuối ------
    { question: "温泉", answer: "Suối nước nóng – おんせん", example: "温泉に入ります。 (Tôi vào suối nước nóng.)" },
    { question: "来週", answer: "Tuần sau – らいしゅう", example: "来週会いましょう。 (Tuần sau gặp nhé.)" },
    { question: "予定", answer: "Kế hoạch – よてい", example: "旅行の予定があります。 (Tôi có kế hoạch đi du lịch.)" },
    { question: "会います", answer: "Gặp – あいます", example: "友だちに会います。 (Tôi gặp bạn.)" },
    { question: "入ります", answer: "Vào – はいります", example: "部屋に入ります。 (Tôi vào phòng.)" },
    { question: "旅行します", answer: "Du lịch – りょこうします", example: "日本へ旅行します。 (Tôi du lịch Nhật Bản.)" }

];


const questionEl = document.getElementById('question');
const answerEl = document.getElementById('answer');
const example = document.getElementById('example');
const prevBtn = document.querySelector('.prev-button');
const progressEl = document.getElementById('progress');


// Gọi hàm khởi tạo khi tải trang
window.onload = initFlashcard;

// Khởi tạo thẻ đầu tiên
function initFlashcard() {
    // Hiển thị nội dung ban đầu
    questionEl.textContent = flashcards[currentCard].question;
    answerEl.textContent = flashcards[currentCard].answer;
    example.textContent = flashcards[currentCard].example;

    // Xóa hiệu ứng cũ
    questionEl.classList.remove('visible');
    answerEl.classList.add('hidden');
    answerEl.classList.remove('visible');
    example.classList.add('hidden');
    example.classList.remove('visible');

    // Thêm hiệu ứng hiển thị
    setTimeout(() => {
        questionEl.classList.add('visible');
    }, 10);

    updateUI();
}

// Hiển thị câu trả lời với hiệu ứng mượt
function showAnswer() {
    answerEl.classList.remove('hidden'); // Hiển thị câu trả lời
    example.classList.remove('hidden'); // Hiển thị example
    setTimeout(() => {
        answerEl.classList.add('visible');  // Thêm hiệu ứng mượt
        example.classList.add('visible');  // Thêm hiệu ứng mượt
    }, 10);
}

// Chuyển sang thẻ tiếp theo
function nextCard() {
    currentCard = (currentCard + 1) % flashcards.length; // Lặp lại từ đầu nếu hết mảng

    // Ẩn câu hỏi và câu trả lời cũ
    questionEl.classList.remove('visible');
    answerEl.classList.add('hidden');
    answerEl.classList.remove('visible');
    example.classList.add('hidden');
    example.classList.remove('visible');

    setTimeout(() => {
        // Hiển thị nội dung mới
        questionEl.textContent = flashcards[currentCard].question;
        answerEl.textContent = flashcards[currentCard].answer;
        example.textContent = flashcards[currentCard].example;

        // Thêm hiệu ứng hiển thị
        questionEl.classList.add('visible');
        updateUI();
    }, 300); 
}

// Quay về thẻ trước đó
function prevCard() {
    // Nếu đang ở thẻ đầu tiên thì không làm gì
    if (currentCard === 0) return;

    currentCard--;

    // Reset trạng thái card
    questionEl.classList.remove('visible');
    answerEl.classList.add('hidden');
    answerEl.classList.remove('visible');
    example.classList.add('hidden');
    example.classList.remove('visible');

    setTimeout(() => {
        // Cập nhật nội dung
        questionEl.textContent = flashcards[currentCard].question;
        answerEl.textContent = flashcards[currentCard].answer;
        example.textContent = flashcards[currentCard].example;

        // Hiện câu hỏi
        questionEl.classList.add('visible');
        updateUI();
    }, 300);
}

function updateUI() {
    // Cập nhật progress: 12 / 80
    progressEl.textContent = `Từ thứ ${currentCard + 1} / ${flashcards.length}`;

    // Disable nút "Từ trước đó" nếu ở thẻ đầu
    prevBtn.disabled = currentCard === 0;
    prevBtn.style.opacity = currentCard === 0 ? '0.5' : '1';
    prevBtn.style.cursor = currentCard === 0 ? 'not-allowed' : 'pointer';
}




