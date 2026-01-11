
        let currentPage = 1;
        let mouseX = 0, mouseY = 0;
        let lastMoveTime = Date.now();
        let moveSpeed = 0;
        let lastX = 0, lastY = 0;
        let isNervous = false;
        let idleTimer;

        const cursor = document.querySelector('.cursor');
        const status = document.getElementById('status');
        const zone = document.getElementById('zone');
        const heart = document.getElementById('heart');

        // Custom cursor
        document.addEventListener('mousemove', (e) => {
            mouseX = e.clientX;
            mouseY = e.clientY;
            cursor.style.left = mouseX - 10 + 'px';
            cursor.style.top = mouseY - 10 + 'px';

            if (currentPage === 2) {
                handleReactions(e);
            }
        });

        function handleReactions(e) {
            // Calculate speed
            const dx = e.clientX - lastX;
            const dy = e.clientY - lastY;
            moveSpeed = Math.sqrt(dx * dx + dy * dy);
            lastX = e.clientX;
            lastY = e.clientY;

            // Reset idle timer
            clearTimeout(idleTimer);
            lastMoveTime = Date.now();

            // Check edge proximity
            const edgeThreshold = 100;
            const nearEdge = e.clientX < edgeThreshold || 
                           e.clientX > window.innerWidth - edgeThreshold ||
                           e.clientY < edgeThreshold || 
                           e.clientY > window.innerHeight - edgeThreshold;

            // Fast movement
            if (moveSpeed > 20) {
                setNervousState(true);
                status.textContent = "You're moving too fast... please slow down";
                heart.classList.add('fast');
            } 
            // Near edge
            else if (nearEdge) {
                setNervousState(true);
                status.textContent = "Don't leave... stay here with me";
                heart.classList.add('fast');
            }
            // Calm
            else {
                setNervousState(false);
                status.textContent = "Thank you for being gentle";
                heart.classList.remove('fast');
            }

            // Set idle detection
            idleTimer = setTimeout(() => {
                const timeSinceMove = Date.now() - lastMoveTime;
                if (timeSinceMove > 3000 && currentPage === 2) {
                    status.textContent = "Are you still there? I can't feel you anymore...";
                    setNervousState(true);
                }
            }, 3000);
        }

        function setNervousState(nervous) {
            isNervous = nervous;
            if (nervous) {
                cursor.classList.add('nervous');
                zone.classList.add('nervous');
            } else {
                cursor.classList.remove('nervous');
                zone.classList.remove('nervous');
            }
        }

        function goToPage(pageNum) {
            document.querySelectorAll('.page').forEach(p => p.classList.remove('active'));
            document.getElementById('page' + pageNum).classList.add('active');
            currentPage = pageNum;

            if (pageNum === 2) {
                lastMoveTime = Date.now();
                status.textContent = "Observing your movements...";
            }
        }
    