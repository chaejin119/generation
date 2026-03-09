document.addEventListener('DOMContentLoaded', () => {
    const photo1 = document.getElementById('photo1');
    const photo2 = document.getElementById('photo2');
    const preview1 = document.getElementById('preview1');
    const preview2 = document.getElementById('preview2');
    const predictBtn = document.getElementById('predict-btn');
    const resetBtn = document.getElementById('reset-btn');
    const loading = document.getElementById('loading');
    const resultArea = document.getElementById('result-area');
    const resultImg = document.getElementById('result-img');
    const physiognomyDesc = document.getElementById('physiognomy-desc');

    // 이미지 미리보기 함수
    function handleImageUpload(inputElement, previewElement) {
        inputElement.addEventListener('change', function(e) {
            const file = e.target.files[0];
            if (file) {
                const reader = new FileReader();
                reader.onload = function(event) {
                    previewElement.innerHTML = `<img src="${event.target.result}" alt="Preview">`;
                };
                reader.readAsDataURL(file);
            }
        });
    }

    handleImageUpload(photo1, preview1);
    handleImageUpload(photo2, preview2);

    // 예측하기 버튼 클릭 이벤트
    predictBtn.addEventListener('click', () => {
        // 사진이 모두 업로드되었는지 확인
        if (!photo1.files[0] || !photo2.files[0]) {
            alert('두 분의 사진을 모두 업로드해주세요!');
            return;
        }

        // 로딩 시작
        predictBtn.classList.add('hidden');
        loading.classList.remove('hidden');
        resultArea.classList.add('hidden');

        // 가짜 딜레이 (AI 분석하는 척)
        setTimeout(() => {
            showResult();
        }, 2500);
    });

    // 결과 보여주기 로직
    function showResult() {
        loading.classList.add('hidden');
        resultArea.classList.remove('hidden');

        // 선택된 성별 가져오기
        const gender = document.querySelector('input[name="gender"]:checked').value;
        const isBoy = gender === 'boy';

        // 성별에 따른 가짜 결과 데이터 (데모 이미지 및 관상학 텍스트 5줄 이내)
        if (isBoy) {
            resultImg.src = 'https://images.unsplash.com/photo-1519689680058-324335c77eba?ixlib=rb-4.0.3&auto=format&fit=crop&w=300&q=80'; // 데모 남자 아기 사진
            physiognomyDesc.innerHTML = `
                <p>1. <strong>[성격]</strong> 눈썹이 짙고 이마가 훤칠하여 호기심이 많고 리더십이 뛰어날 상입니다.</p>
                <p>2. <strong>[성격]</strong> 입꼬리가 살짝 올라가 주변 사람들에게 항상 긍정적인 에너지를 줍니다.</p>
                <p>3. <strong>[적성]</strong> 눈빛이 총명하여 복잡한 문제를 해결하는 데 탁월한 재능이 보입니다.</p>
                <p>4. <strong>[직업]</strong> 뚜렷한 이목구비는 뛰어난 언변과 논리력을 상징하여, 미래에 <strong>훌륭한 CEO나 변호사</strong>가 될 가능성이 높습니다.</p>
                <p>5. <strong>[총평]</strong> 부모님의 둥근 얼굴형을 닮아 인덕이 많고 평생 주변의 귀인으로부터 도움을 받을 사주입니다.</p>
            `;
        } else {
            resultImg.src = 'https://images.unsplash.com/photo-1519689531536-e6963e639209?ixlib=rb-4.0.3&auto=format&fit=crop&w=300&q=80'; // 데모 여자 아기 사진
            physiognomyDesc.innerHTML = `
                <p>1. <strong>[성격]</strong> 눈망울이 크고 맑아 감수성이 매우 풍부하고 타인에 대한 공감 능력이 뛰어납니다.</p>
                <p>2. <strong>[성격]</strong> 코끝이 둥글고 예뻐서 예술적인 감각을 지녔으며 매사에 꼼꼼한 성격입니다.</p>
                <p>3. <strong>[적성]</strong> 턱선이 부드러워 사람들과 조화롭게 어울리는 협업 능력이 탁월합니다.</p>
                <p>4. <strong>[직업]</strong> 섬세한 표현력과 따뜻한 심성을 바탕으로, 미래에 <strong>유명한 디자이너나 교육자</strong>로 크게 성공할 상입니다.</p>
                <p>5. <strong>[총평]</strong> 부모님의 선한 눈매를 물려받아 대인관계가 원만하며, 자신이 좋아하는 일에서 큰 성취를 이룰 것입니다.</p>
            `;
        }
    }

    // 초기화 버튼
    resetBtn.addEventListener('click', () => {
        resultArea.classList.add('hidden');
        predictBtn.classList.remove('hidden');
        
        // 사진 초기화
        photo1.value = '';
        photo2.value = '';
        preview1.innerHTML = '<span>미리보기</span>';
        preview2.innerHTML = '<span>미리보기</span>';
        
        window.scrollTo({ top: 0, behavior: 'smooth' });
    });
});