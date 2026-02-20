document.addEventListener('DOMContentLoaded', () => {
    const matchInput = document.getElementById('match-input');
    const sportSelect = document.getElementById('sport-select');
    const analyzeBtn = document.getElementById('analyze-btn');
    const btnContent = document.getElementById('btn-content');
    const btnLoader = document.getElementById('btn-loader');
    const outputZone = document.getElementById('output-zone');
    const displaySport = document.getElementById('display-sport');
    const momentsContent = document.getElementById('moments-content');
    const copyBtn = document.getElementById('copy-btn');

    let currentResult = '';

    const setLoading = (loading) => {
        analyzeBtn.disabled = loading;
        btnContent.style.display = loading ? 'none' : 'flex';
        btnLoader.style.display = loading ? 'flex' : 'none';
    };

    const analyzeMatch = async () => {
        const description = matchInput.value.trim();
        const sport = sportSelect.value;

        if (!description) {
            matchInput.style.borderColor = 'var(--critical)';
            matchInput.focus();
            setTimeout(() => {
                matchInput.style.borderColor = 'var(--border)';
            }, 2000);
            return;
        }

        setLoading(true);
        outputZone.style.display = 'none';

        try {
            const response = await fetch('/api/analyze', {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify({ description, sport }),
            });

            const data = await response.json();

            if (response.ok) {
                currentResult = data.moments;
                displaySport.textContent = sport;
                momentsContent.innerHTML = marked.parse(data.moments);
                outputZone.style.display = 'block';
                outputZone.scrollIntoView({ behavior: 'smooth', block: 'start' });
            } else {
                throw new Error(data.detail || 'Analysis failed. Please try again.');
            }
        } catch (error) {
            console.error('Analysis error:', error);
            // Show error inline instead of alert
            outputZone.style.display = 'block';
            displaySport.textContent = 'Error';
            momentsContent.innerHTML = `<p style="color: var(--critical);">⚠️ ${error.message}</p><p>Please try again in a moment.</p>`;
        } finally {
            setLoading(false);
        }
    };

    analyzeBtn.addEventListener('click', analyzeMatch);

    matchInput.addEventListener('keydown', (e) => {
        if (e.key === 'Enter' && (e.ctrlKey || e.metaKey)) {
            analyzeMatch();
        }
    });

    copyBtn.addEventListener('click', () => {
        if (!currentResult) return;
        navigator.clipboard.writeText(currentResult).then(() => {
            const original = copyBtn.innerHTML;
            copyBtn.innerHTML = '<span style="font-size: 0.7rem; font-weight: 600; color: var(--accent); white-space: nowrap;">Copied!</span>';
            setTimeout(() => {
                copyBtn.innerHTML = original;
            }, 1800);
        });
    });
});
