document.addEventListener('DOMContentLoaded', () => {
    const inputText = document.getElementById('input-text');
    const outputText = document.getElementById('output-text');
    const btnUppercase = document.getElementById('btn-uppercase');
    const btnClear = document.getElementById('btn-clear');
    
    const statChars = document.getElementById('stat-chars');
    const statWords = document.getElementById('stat-words');

    const apiParam = document.getElementById('api-param');
    const btnApiTest = document.getElementById('btn-api-test');
    const apiSpinner = document.getElementById('api-spinner');
    const apiResponseOutput = document.getElementById('api-response-output');

    // 1. Word and Character Statistics (Realtime calculation)
    inputText.addEventListener('input', () => {
        const text = inputText.value;
        statChars.textContent = text.length;

        // Count words accurately
        const words = text.trim() === '' ? 0 : text.trim().split(/\s+/).length;
        statWords.textContent = words;
    });

    // 2. Uppercase Transformation (Client-side logic)
    btnUppercase.addEventListener('click', () => {
        const text = inputText.value;
        if (text.trim() === '') {
            showNotification('请先在左侧输入文本！');
            return;
        }
        outputText.value = text.toUpperCase();
    });

    // 3. Reset Fields
    btnClear.addEventListener('click', () => {
        inputText.value = '';
        outputText.value = '';
        statChars.textContent = '0';
        statWords.textContent = '0';
        showNotification('已清空内容');
    });

    // 4. Backend API Communication Test
    btnApiTest.addEventListener('click', async () => {
        const name = apiParam.value.trim() || 'World';
        
        // Show spinner and disable button
        btnApiTest.disabled = true;
        apiSpinner.style.display = 'inline-block';
        apiResponseOutput.textContent = '正在发起请求，请稍候...';

        try {
            // Assume the backend runs on http://localhost:8000 during local development
            const backendUrl = `http://localhost:8000/api/hello?name=${encodeURIComponent(name)}`;
            
            const response = await fetch(backendUrl, {
                method: 'GET',
                headers: {
                    'Accept': 'application/json'
                }
            });

            if (!response.ok) {
                throw new Error(`HTTP 异常! 状态码: ${response.status}`);
            }

            const data = await response.json();
            
            // Format and display response pretty
            apiResponseOutput.textContent = JSON.stringify(data, null, 4);
            apiResponseOutput.style.color = 'hsl(var(--accent-teal))';
        } catch (error) {
            console.error('API Error:', error);
            apiResponseOutput.textContent = `❌ 连接后端服务失败。\n\n原因: ${error.message}\n\n提示: 请确保 backend/ 目录下的后端服务已经启动 (默认运行在 http://localhost:8000)，并且已开启跨域配置 (CORS)。`;
            apiResponseOutput.style.color = '#ef4444'; // Soft Red color for errors
        } finally {
            // Restore button state
            btnApiTest.disabled = false;
            apiSpinner.style.display = 'none';
        }
    });

    // Elegant Toast Notification
    function showNotification(message) {
        let toast = document.createElement('div');
        toast.style.position = 'fixed';
        toast.style.bottom = '2rem';
        toast.style.right = '2rem';
        toast.style.background = 'rgba(22, 28, 45, 0.9)';
        toast.style.border = '1px solid hsl(var(--card-border))';
        toast.style.color = 'hsl(var(--text-primary))';
        toast.style.padding = '0.75rem 1.5rem';
        toast.style.borderRadius = '10px';
        toast.style.backdropFilter = 'blur(8px)';
        toast.style.boxShadow = '0 10px 25px rgba(0,0,0,0.3)';
        toast.style.fontSize = '0.9rem';
        toast.style.fontWeight = '500';
        toast.style.zIndex = '9999';
        toast.style.animation = 'fadeIn 0.2s ease';
        toast.textContent = message;

        document.body.appendChild(toast);

        setTimeout(() => {
            toast.style.opacity = '0';
            toast.style.transition = 'opacity 0.3s ease';
            setTimeout(() => toast.remove(), 300);
        }, 2000);
    }
});
