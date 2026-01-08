// Mobile Menu Logic
document.addEventListener('DOMContentLoaded', () => {
    const mobileMenuBtn = document.getElementById('mobile-menu-btn');
    const mobileMenu = document.getElementById('mobile-menu');

    if (mobileMenuBtn && mobileMenu) {
        mobileMenuBtn.addEventListener('click', () => {
            mobileMenu.classList.toggle('hidden');
        });
    }

    // Copy Address Logic
    const copyBtn = document.getElementById('copy-address-btn');
    if (copyBtn) {
        copyBtn.addEventListener('click', async () => {
            const address = copyBtn.getAttribute('data-address');
            try {
                await navigator.clipboard.writeText(address);

                // Visual Feedback
                const originalContent = copyBtn.innerHTML;
                const codeElement = copyBtn.querySelector('code');
                const iconContainer = copyBtn.querySelector('div.absolute');

                // Change border color
                copyBtn.classList.remove('border-gray-200', 'dark:border-white/10');
                copyBtn.classList.add('border-green-500', 'bg-green-50', 'dark:bg-green-900/20');

                // Update text/icon to show success
                if (iconContainer) {
                    iconContainer.innerHTML = `<svg class="w-5 h-5 text-green-600 dark:text-green-400" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M5 13l4 4L19 7" /></svg>`;
                }

                // Reset after 2 seconds
                setTimeout(() => {
                    copyBtn.classList.remove('border-green-500', 'bg-green-50', 'dark:bg-green-900/20');
                    copyBtn.classList.add('border-gray-200', 'dark:border-white/10');
                    if (iconContainer) {
                        iconContainer.innerHTML = `<svg class="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M8 16H6a2 2 0 01-2-2V6a2 2 0 012-2h8a2 2 0 012 2v2m-6 12h8a2 2 0 002-2v-8a2 2 0 00-2-2h-8a2 2 0 00-2 2v8a2 2 0 002 2z" /></svg>`;
                    }
                }, 2000);

            } catch (err) {
                console.error('Failed to copy text: ', err);
            }
        });
    }

    // FAQ Accordion Logic
    const faqToggles = document.querySelectorAll('.faq-toggle');

    faqToggles.forEach(toggle => {
        toggle.addEventListener('click', () => {
            const content = toggle.nextElementSibling;
            const icon = toggle.querySelector('svg');

            // Toggle current item
            if (content.style.height && content.style.height !== '0px') {
                content.style.height = '0px';
                icon.classList.remove('rotate-180');
            } else {
                // Optional: Close others
                document.querySelectorAll('.faq-content').forEach(c => {
                    c.style.height = '0px';
                    c.previousElementSibling.querySelector('svg').classList.remove('rotate-180');
                });

                content.style.height = content.scrollHeight + 'px';
                icon.classList.add('rotate-180');
            }
        });
    });
});
