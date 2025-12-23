import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [CommonModule],
  template: `
    <div class="app-container">
      <!-- Fixed Header -->
      <header class="main-header">
        <div class="container">
          <div class="header-content">
            <div class="logo">
              <span class="logo-text">KD</span>
              <span class="logo-subtitle">Портфолио</span>
            </div>
            
            <nav class="main-nav">
              <button class="nav-link" (click)="scrollToSection('home')" [class.active]="activeSection === 'home'">Главная</button>
              <button class="nav-link" (click)="scrollToSection('courses')" [class.active]="activeSection === 'courses'">Курсы</button>
              <button class="nav-link" (click)="scrollToSection('projects')" [class.active]="activeSection === 'projects'">Проекты</button>
              <button class="nav-link" (click)="scrollToSection('practice')" [class.active]="activeSection === 'practice'">Практика</button>
              <button class="nav-link" (click)="scrollToSection('self-development')" [class.active]="activeSection === 'self-development'">Саморазвитие</button>
              <button class="nav-link" (click)="scrollToSection('about')" [class.active]="activeSection === 'about'">Обо мне</button>
            </nav>
            
            <button class="mobile-menu-btn" (click)="toggleMobileMenu()">
              <span class="menu-icon">☰</span>
            </button>
          </div>
        </div>
      </header>

      <!-- Mobile Menu -->
      <div class="mobile-menu" [class.active]="mobileMenuOpen">
        <div class="mobile-menu-content">
          <button class="mobile-nav-link" (click)="scrollToSection('home'); toggleMobileMenu()">Главная</button>
          <button class="mobile-nav-link" (click)="scrollToSection('courses'); toggleMobileMenu()">Курсы</button>
          <button class="mobile-nav-link" (click)="scrollToSection('projects'); toggleMobileMenu()">Проекты</button>
          <button class="mobile-nav-link" (click)="scrollToSection('practice'); toggleMobileMenu()">Практика</button>
          <button class="mobile-nav-link" (click)="scrollToSection('self-development'); toggleMobileMenu()">Саморазвитие</button>
          <button class="mobile-nav-link" (click)="scrollToSection('about'); toggleMobileMenu()">Обо мне</button>
        </div>
      </div>

      <!-- Main Content -->
      <main>
        <!-- Hero Section -->
        <section id="home" class="hero-section">
          <div class="container">
            <div class="hero-content">
              <div class="hero-left">
                <div class="hero-badge">Студент-разработчик</div>
                <h1 class="hero-title">Кунцман<br>Даниил</h1>
                <p class="hero-subtitle">
                  Специальность: 09.02.07 «Информационные системы и программирование»<br>
                  ГБПОУ МО «Люберецкий техникум имени Ю.А. Гагарина»
                </p>
                <div class="hero-stats">
                  <div class="stat">
                    <div class="stat-number">5+</div>
                    <div class="stat-label">Курсов</div>
                  </div>
                  <div class="stat">
                    <div class="stat-number">6+</div>
                    <div class="stat-label">Проектов</div>
                  </div>
                  <div class="stat">
                    <div class="stat-number">2026</div>
                    <div class="stat-label">Выпуск</div>
                  </div>
                </div>
                <div class="hero-actions">
                  <button class="btn btn-primary" (click)="scrollToSection('projects')">
                    <span>Смотреть проекты</span>
                    <span class="btn-icon">→</span>
                  </button>
                  <button class="btn btn-secondary" (click)="scrollToSection('courses')">
                    <span>Мои сертификаты</span>
                  </button>
                </div>
              </div>
              
              <div class="hero-right">
                <div class="avatar-container">
                  <img src="https://github.com/Kusmanito/photos/blob/main/photo_2025-12-22_13-57-57.jpg?raw=true" 
                       alt="Кунцман Даниил" class="hero-avatar">
                  <div class="avatar-border"></div>
                </div>
              </div>
            </div>
          </div>
        </section>

        <!-- Courses Section -->
        <section id="courses" class="section">
          <div class="container">
            <div class="section-header">
              <h2 class="section-title">Курсы и сертификаты</h2>
              <p class="section-description">Программы обучения, пройденные для профессионального развития</p>
            </div>
            
            <div class="courses-grid">
              <div class="course-card">
                <div class="course-header">
                  <div class="course-platform">СберУниверситет</div>
                  <div class="course-year">2024</div>
                </div>
                <h3 class="course-title">Введение в IT-агенты</h3>
                <p class="course-description">Изучение принципов работы IT-агентов, их применения и интеграции в современные системы.</p>
                <div class="course-skills">
                  <span class="skill-tag">IT-агенты</span>
                  <span class="skill-tag">Автоматизация</span>
                  <span class="skill-tag">Интеграция</span>
                </div>
                <a href="https://github.com/Kusmanito/photos/blob/main/Sber%201.png?raw=true" 
                   target="_blank" class="course-link">
                  Открыть сертификат
                </a>
              </div>
              
              <div class="course-card">
                <div class="course-header">
                  <div class="course-platform">СберУниверситет</div>
                  <div class="course-year">2024</div>
                </div>
                <h3 class="course-title">Генеративное искусство</h3>
                <p class="course-description">Освоение технологий создания цифрового искусства с помощью алгоритмов и нейросетей.</p>
                <div class="course-skills">
                  <span class="skill-tag">Генеративное искусство</span>
                  <span class="skill-tag">Нейросети</span>
                  <span class="skill-tag">Творчество</span>
                </div>
                <a href="https://github.com/Kusmanito/photos/blob/main/Sber%202.png?raw=true" 
                   target="_blank" class="course-link">
                  Открыть сертификат
                </a>
              </div>
              
              <div class="course-card">
                <div class="course-header">
                  <div class="course-platform">СберУниверситет</div>
                  <div class="course-year">2024</div>
                </div>
                <h3 class="course-title">Работа с LLM GigaChat</h3>
                <p class="course-description">Развитие навыков эффективной коммуникации и ведения переговоров.</p>
                <div class="course-skills">
                  <span class="skill-tag">Коммуникация</span>
                  <span class="skill-tag">Переговоры</span>
                  <span class="skill-tag">Презентации</span>
                </div>
                <a href="https://github.com/Kusmanito/photos/blob/main/Sber%203.png?raw=true" 
                   target="_blank" class="course-link">
                  Открыть сертификат
                </a>
              </div>
              
              <div class="course-card">
                <div class="course-header">
                  <div class="course-platform">VK Education</div>
                  <div class="course-year">2023</div>
                </div>
                <h3 class="course-title">Введение в IT</h3>
                <p class="course-description">Основы информационных технологий и программирования.</p>
                <div class="course-skills">
                  <span class="skill-tag">Основы IT</span>
                  <span class="skill-tag">Алгоритмы</span>
                  <span class="skill-tag">Программирование</span>
                </div>
                <a href="https://github.com/Kusmanito/photos/blob/main/VK%20education.jpg?raw=true" 
                   target="_blank" class="course-link">
                  Открыть сертификат
                </a>
              </div>
              
              <div class="course-card">
                <div class="course-header">
                  <div class="course-platform">Айтилогия</div>
                  <div class="course-year">2023</div>
                </div>
                <h3 class="course-title">Frontend - старт</h3>
                <p class="course-description">Основы frontend-разработки: HTML, CSS, JavaScript для создания веб-интерфейсов.</p>
                <div class="course-skills">
                  <span class="skill-tag">HTML/CSS</span>
                  <span class="skill-tag">JavaScript</span>
                  <span class="skill-tag">Веб-разработка</span>
                </div>
                <a href="https://github.com/Kusmanito/photos/blob/main/%D0%90%D0%B9%D1%82%D0%B8%D0%BB%D0%BE%D0%B3%D0%B8%D1%8F%20(1).jpeg?raw=true" 
                   target="_blank" class="course-link">
                  Открыть сертификат
                </a>
              </div>
            </div>
          </div>
        </section>

        <!-- Projects Section -->
        <section id="projects" class="section bg-light">
          <div class="container">
            <div class="section-header">
              <h2 class="section-title">Проекты</h2>
              <p class="section-description">Практические работы и реализованные проекты</p>
            </div>
            
            <div class="projects-grid">
              <div class="project-card">
                <div class="project-type">Командный проект</div>
                <h3 class="project-title">Документооборот в команде</h3>
                <p class="project-description">Реализация системы документооборота для оптимизации рабочих процессов в команде.</p>
                <div class="project-roles">
                  <span class="role">Программист</span>
                  <span class="role">Аналитик</span>
                  <span class="role">Менеджер</span>
                </div>
                <div class="project-links">
                  <a href="https://drive.google.com/drive/u/1/folders/1rZdZ3ojoRio_9-i7SDCiEeu4agwjhkdS" 
                     target="_blank" class="project-link">
                    <span>Документация</span>
                    <span class="link-icon">↗</span>
                  </a>
                  <a href="https://kusmanito.github.io/noveldoc/" 
                     target="_blank" class="project-link">
                    <span>Новелла проекта</span>
                    <span class="link-icon">📖</span>
                  </a>
                </div>
              </div>
              
              <div class="project-card">
                <div class="project-type">Конкурсный проект</div>
                <h3 class="project-title">Лифт-система</h3>
                <p class="project-description">Проект для конкурса "Система" - разработка собственного продукта для оптимизации логистических процессов.</p>
                <div class="project-roles">
                  <span class="role">Аналитик данных</span>
                  <span class="role">Разработчик</span>
                </div>
                <div class="project-links">
                  <a href="https://drive.google.com/drive/u/1/folders/1rZdZ3ojoRio_9-i7SDCiEeu4agwjhkdS" 
                     target="_blank" class="project-link">
                    <span>Презентация</span>
                    <span class="link-icon">↗</span>
                  </a>
                </div>
              </div>
              
              <div class="project-card">
                <div class="project-type">Веб-приложение</div>
                <h3 class="project-title">Astra</h3>
                <p class="project-description">Современное веб-приложение с адаптивным дизайном и интерактивными элементами.</p>
                <div class="project-roles">
                  <span class="role">Frontend разработчик</span>
                </div>
                <div class="project-links">
                  <a href="https://kusmanito.github.io/astra/" target="_blank" class="project-link">
                    <span>Посмотреть проект</span>
                    <span class="link-icon">↗</span>
                  </a>
                </div>
              </div>
              
              <div class="project-card">
                <div class="project-type">Чемпионат</div>
                <h3 class="project-title">Три проекта (Tri, Tri2, Tri3)</h3>
                <p class="project-description">Три связанных проекта, разработанных для чемпионата по веб-разработке.</p>
                <div class="project-roles">
                  <span class="role">Fullstack разработчик</span>
                </div>
                <div class="project-links">
                  <a href="https://kusmanito.github.io/Tri/" target="_blank" class="project-link">
                    <span>Проект Tri</span>
                    <span class="link-icon">↗</span>
                  </a>
                  <a href="https://kusmanito.github.io/Tri2/" target="_blank" class="project-link">
                    <span>Проект Tri2</span>
                  </a>
                  <a href="https://kusmanito.github.io/Tri3/" target="_blank" class="project-link">
                    <span>Проект Tri3</span>
                  </a>
                </div>
              </div>
              
              <div class="project-card">
                <div class="project-type">Интерактивный проект</div>
                <h3 class="project-title">Каталог автомобилей</h3>
                <p class="project-description">Интерактивный каталог автомобилей с фильтрацией и детальной информацией.</p>
                <div class="project-roles">
                  <span class="role">Frontend разработчик</span>
                </div>
                <div class="project-links">
                  <a href="https://kusmanito.github.io/cars/" target="_blank" class="project-link">
                    <span>Посмотреть проект</span>
                    <span class="link-icon">↗</span>
                  </a>
                </div>
              </div>
            </div>
          </div>
        </section>

        <!-- Practice Section -->
        <section id="practice" class="section">
          <div class="container">
            <div class="section-header">
              <h2 class="section-title">Практика</h2>
              <p class="section-description">Производственная практика в библиотеке</p>
            </div>
            
            <div class="practice-content">
              <div class="practice-info">
                <div class="practice-details">
                  <h3 class="practice-title">Библиотека, ул. Академика Жукова, 34, Дзержинский</h3>
                  <div class="practice-meta">
                    <span class="meta-item">📍 Дзержинский</span>
                    <span class="meta-item">📅 Производственная практика</span>
                  </div>
                  
                  <div class="practice-description">
                    <p>Практика проходила в библиотеке по адресу ул. Академика Жукова, 34, Дзержинский. 
                    Мы с одногрупниками мыли полки, мыли книги и перетаскивали стеллажи.</p>
                  </div>
                  
                  <div class="practice-tasks">
                    <h4>Выполненные задачи:</h4>
                    <div class="tasks-list">
                      <div class="task">
                        <span class="task-icon">✓</span>
                        <span class="task-text">Очистка полок от пыли</span>
                      </div>
                      <div class="task">
                        <span class="task-icon">✓</span>
                        <span class="task-text">Очистка книг от пыли</span>
                      </div>
                      <div class="task">
                        <span class="task-icon">✓</span>
                        <span class="task-text">Перестановка стеллажей</span>
                      </div>
                      <div class="task">
                        <span class="task-icon">✓</span>
                        <span class="task-text">Систематизация книжного фонда</span>
                      </div>
                    </div>
                  </div>
                </div>
                
                <div class="practice-media">
                  <div class="practice-image-wrapper">
                    <img src="https://github.com/Kusmanito/photos/blob/main/photo_2025-12-22_13-57-52.jpg?raw=true" 
                         alt="Практика в библиотеке" class="practice-image">
                  </div>
                  <a href="https://kusmanito.github.io/NovelPracFin/" target="_blank" class="practice-link">
                    <span class="link-icon">📖</span>
                    <span>Интерактивная новелла о практике</span>
                  </a>
                </div>
              </div>
              
              <div class="practice-reflection">
                <h4>Приобретенные навыки:</h4>
                <p>Развитие навыков организации пространства, системного подхода к работе и внимания к деталям. 
                Работа с библиотечным фондом научила ценить структурированность информации и важность её сохранения.</p>
              </div>
            </div>
          </div>
        </section>

        <!-- Self-Development Section -->
        <section id="self-development" class="section bg-light">
          <div class="container">
            <div class="section-header">
              <h2 class="section-title">Саморазвитие</h2>
              <p class="section-description">Дорожная карта профессионального роста</p>
            </div>
            
            <div class="self-development-grid">
              <!-- Карточка 1: Frontend -->
              <div class="development-card">
                <div class="development-card-header">
                  <h3 class="development-card-title">Frontend разработка</h3>
                  <p class="development-card-subtitle">Изучение современных фреймворков и библиотек</p>
                </div>
                <div class="development-progress">
                  <div class="progress-label">
                    <span>Frontend</span>
                    <span class="progress-percentage">70%</span>
                  </div>
                  <div class="progress-bar">
                    <div class="progress-fill" style="width: 70%;"></div>
                  </div>
                </div>
              </div>
              
              <!-- Карточка 2: Квалификация -->
              <div class="development-card">
                <div class="development-card-header">
                  <h3 class="development-card-title">Квалификация</h3>
                  <p class="development-card-subtitle">Паспорт квалификации и профессиональные стандарты</p>
                </div>
                <div class="development-progress">
                  <div class="progress-label">
                    <span>Квалификация</span>
                    <span class="progress-percentage">85%</span>
                  </div>
                  <div class="progress-bar">
                    <div class="progress-fill" style="width: 85%;"></div>
                  </div>
                </div>
              </div>
              
              <!-- Карточка 3: Python -->
              <div class="development-card">
                <div class="development-card-header">
                  <h3 class="development-card-title">Python программирование</h3>
                  <p class="development-card-subtitle">Разработка на Python и изучение фреймворков</p>
                </div>
                <div class="development-progress">
                  <div class="progress-label">
                    <span>Python</span>
                    <span class="progress-percentage">60%</span>
                  </div>
                  <div class="progress-bar">
                    <div class="progress-fill" style="width: 60%;"></div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        <!-- About Section -->
        <section id="about" class="section">
          <div class="container">
            <div class="section-header">
              <h2 class="section-title">Обо мне</h2>
              <p class="section-description">Профессиональная биография и контакты</p>
            </div>
            
            <div class="about-grid">
              <div class="about-card">
                <h3 class="about-card-title">Образование</h3>
                <div class="about-card-content">
                  <div class="info-item">
                    <span class="info-label">Учебное заведение:</span>
                    <span class="info-value">ГБПОУ МО «Люберецкий техникум имени Ю.А. Гагарина»</span>
                  </div>
                  <div class="info-item">
                    <span class="info-label">Специальность:</span>
                    <span class="info-value">09.02.07 «Информационные системы и программирование»</span>
                  </div>
                  <div class="info-item">
                    <span class="info-label">Год окончания:</span>
                    <span class="info-value">2026</span>
                  </div>
                </div>
              </div>
              
              <div class="about-card">
                <h3 class="about-card-title">Навыки</h3>
                <div class="about-card-content">
                  <div class="skills-category">
                    <h4>Языки программирования:</h4>
                    <div class="skills-list">
                      <span class="skill-item">JavaScript</span>
                      <span class="skill-item">TypeScript</span>
                      <span class="skill-item">Python</span>
                      <span class="skill-item">1C</span>
                      <span class="skill-item">Bash</span>
                    </div>
                  </div>
                  <div class="skills-category">
                    <h4>Инструменты и технологии:</h4>
                    <div class="skills-list">
                      <span class="skill-item">Angular</span>
                      <span class="skill-item">GigaChat</span>
                      <span class="skill-item">Git</span>
                      <span class="skill-item">HTML/CSS</span>
                      <span class="skill-item">REST API</span>
                    </div>
                  </div>
                </div>
              </div>
              
              <div class="about-card">
                <h3 class="about-card-title">Контакты</h3>
                <div class="about-card-content">
                  <a href="https://github.com/Kusmanito" target="_blank" class="contact-item">
                    <span class="contact-icon">github</span>
                    <div class="contact-info">
                      <span class="contact-name">GitHub</span>
                      <span class="contact-detail">Kusmanito</span>
                    </div>
                  </a>
                  
                  <a href="https://ru.yougile.com/board/csc64n91zzhm" target="_blank" class="contact-item">
                    <span class="contact-icon">📋</span>
                    <div class="contact-info">
                      <span class="contact-name">YouGile Projects</span>
                      <span class="contact-detail">Проекты и задачи</span>
                    </div>
                  </a>
                  
                  <a href="https://t.me/KuMyers" target="_blank" class="contact-item">
                    <span class="contact-icon">telegram</span>
                    <div class="contact-info">
                      <span class="contact-name">Telegram</span>
                      <span class="contact-detail">@KuMyers</span>
                    </div>
                  </a>
                </div>
              </div>
              
              <div class="about-card">
                <h3 class="about-card-title">Профессиональная биография</h3>
                <div class="about-card-content">
                  <p>Студент Люберецкого техникума имени Ю.А. Гагарина, увлеченный созданием современных 
                  и функциональных веб-приложений. Заинтересован в frontend-разработке и создании 
                  удобных пользовательских интерфейсов.</p>
                  <p>Стремлюсь к постоянному профессиональному росту и изучению новых технологий 
                  в сфере веб-разработки.</p>
                </div>
              </div>
            </div>
          </div>
        </section>
      </main>

      <!-- Footer -->
      <footer class="footer">
        <div class="container">
          <div class="footer-content">
            <div class="footer-info">
              <div class="footer-logo">
                <span class="footer-logo-text">Кунцман Даниил</span>
                <span class="footer-subtitle">Студент-разработчик</span>
              </div>
              <p class="footer-text">
                ГБПОУ МО «Люберецкий техникум имени Ю.А. Гагарина»<br>
                Специальность: 09.02.07 «Информационные системы и программирование»
              </p>
            </div>
            
            <div class="footer-nav">
              <button class="footer-nav-link" (click)="scrollToSection('home')">Главная</button>
              <button class="footer-nav-link" (click)="scrollToSection('courses')">Курсы</button>
              <button class="footer-nav-link" (click)="scrollToSection('projects')">Проекты</button>
              <button class="footer-nav-link" (click)="scrollToSection('practice')">Практика</button>
              <button class="footer-nav-link" (click)="scrollToSection('self-development')">Саморазвитие</button>
              <button class="footer-nav-link" (click)="scrollToSection('about')">Обо мне</button>
            </div>
            
            <div class="footer-bottom">
              <p>© {{currentYear}} Кунцман Даниил. Все права защищены.</p>
              <p class="footer-graduation">Год окончания обучения: 2026</p>
            </div>
          </div>
        </div>
      </footer>
    </div>
  `,
  styles: [`
    /* Глобальные переменные */
    :root {
      --primary-color: #2c3e50;
      --primary-dark: #1a252f;
      --primary-light: #3498db;
      --secondary-color: #34495e;
      --accent-color: #2980b9;
      --light-color: #ecf0f1;
      --lighter-color: #f8f9fa;
      --text-color: #333333;
      --text-light: #7f8c8d;
      --border-color: #e0e0e0;
      --white: #ffffff;
      --shadow-sm: 0 2px 4px rgba(0,0,0,0.1);
      --shadow-md: 0 4px 8px rgba(0,0,0,0.1);
      --shadow-lg: 0 8px 16px rgba(0,0,0,0.1);
      --border-radius: 8px;
      --border-radius-sm: 4px;
      --transition: all 0.3s ease;
    }

    * {
      margin: 0;
      padding: 0;
      box-sizing: border-box;
    }

    html {
      scroll-behavior: smooth;
    }

    body {
      font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, Oxygen, Ubuntu, sans-serif;
      line-height: 1.6;
      color: var(--text-color);
      background-color: var(--white);
      overflow-x: hidden;
    }

    .app-container {
      min-height: 100vh;
      display: flex;
      flex-direction: column;
    }

    .container {
      max-width: 1200px;
      margin: 0 auto;
      padding: 0 20px;
    }

    /* Header */
    .main-header {
      position: fixed;
      top: 0;
      left: 0;
      right: 0;
      background: var(--white);
      box-shadow: var(--shadow-sm);
      z-index: 1000;
      padding: 16px 0;
    }

    .header-content {
      display: flex;
      justify-content: space-between;
      align-items: center;
    }

    .logo {
      display: flex;
      flex-direction: column;
      align-items: flex-start;
    }

    .logo-text {
      font-size: 24px;
      font-weight: 700;
      color: var(--primary-color);
      letter-spacing: -0.5px;
    }

    .logo-subtitle {
      font-size: 12px;
      color: var(--text-light);
      margin-top: 2px;
    }

    .main-nav {
      display: flex;
      gap: 32px;
    }

    .nav-link {
      background: none;
      border: none;
      color: var(--text-color);
      font-size: 16px;
      font-weight: 500;
      cursor: pointer;
      padding: 8px 0;
      position: relative;
      transition: var(--transition);
      text-shadow: 0 1px 1px rgba(255,255,255,0.8);
      padding: 8px 12px;
      border-radius: 6px;
    }

    .nav-link:hover {
      color: var(--primary-light);
      background: rgba(52, 152, 219, 0.1);
    }

    .nav-link.active {
      color: var(--primary-light);
      background: rgba(52, 152, 219, 0.1);
      font-weight: 600;
    }

    .nav-link.active::after {
      content: '';
      position: absolute;
      bottom: 0;
      left: 12px;
      right: 12px;
      height: 2px;
      background: var(--primary-light);
      border-radius: 2px;
    }

    .mobile-menu-btn {
      display: none;
      background: none;
      border: none;
      font-size: 24px;
      cursor: pointer;
      color: var(--primary-color);
      padding: 8px;
      border-radius: 4px;
      background: rgba(44, 62, 80, 0.05);
    }

    /* Mobile Menu */
    .mobile-menu {
      position: fixed;
      top: 0;
      right: -100%;
      width: 280px;
      height: 100vh;
      background: var(--white);
      box-shadow: var(--shadow-lg);
      z-index: 1100;
      transition: var(--transition);
    }

    .mobile-menu.active {
      right: 0;
    }

    .mobile-menu-content {
      padding: 80px 24px 40px;
      display: flex;
      flex-direction: column;
      gap: 16px;
    }

    .mobile-nav-link {
      background: none;
      border: none;
      color: var(--text-color);
      font-size: 18px;
      text-align: left;
      padding: 12px 16px;
      cursor: pointer;
      border-radius: var(--border-radius-sm);
      transition: var(--transition);
      background: rgba(44, 62, 80, 0.05);
      font-weight: 500;
    }

    .mobile-nav-link:hover {
      background: var(--light-color);
      color: var(--primary-light);
    }

    /* Main Content */
    main {
      flex: 1;
      margin-top: 80px;
    }

    /* Hero Section */
    .hero-section {
      padding: 80px 0;
      background: linear-gradient(135deg, var(--lighter-color) 0%, var(--white) 100%);
    }

    .hero-content {
      display: grid;
      grid-template-columns: 1fr 1fr;
      gap: 60px;
      align-items: center;
    }

    .hero-badge {
      display: inline-block;
      background: var(--primary-light);
      color: var(--white);
      padding: 6px 16px;
      border-radius: 20px;
      font-size: 14px;
      font-weight: 500;
      margin-bottom: 24px;
      text-shadow: 0 1px 2px rgba(0,0,0,0.2);
      box-shadow: 0 2px 4px rgba(52, 152, 219, 0.3);
    }

    .hero-title {
      font-size: 48px;
      font-weight: 700;
      color: var(--primary-color);
      line-height: 1.1;
      margin-bottom: 20px;
      text-shadow: 0 1px 1px rgba(0,0,0,0.1);
    }

    .hero-subtitle {
      font-size: 18px;
      color: var(--secondary-color);
      line-height: 1.6;
      margin-bottom: 32px;
    }

    .hero-stats {
      display: flex;
      gap: 40px;
      margin-bottom: 40px;
    }

    .stat {
      text-align: center;
    }

    .stat-number {
      font-size: 36px;
      font-weight: 700;
      color: var(--primary-color);
      line-height: 1;
      margin-bottom: 4px;
      text-shadow: 0 1px 1px rgba(0,0,0,0.1);
    }

    .stat-label {
      font-size: 14px;
      color: var(--text-light);
      font-weight: 500;
    }

    .hero-actions {
      display: flex;
      gap: 16px;
    }

    .btn {
      padding: 14px 28px;
      border-radius: var(--border-radius);
      font-size: 16px;
      font-weight: 600;
      cursor: pointer;
      transition: var(--transition);
      border: 2px solid transparent;
      display: inline-flex;
      align-items: center;
      gap: 8px;
      text-decoration: none;
      position: relative;
      overflow: hidden;
      text-shadow: 0 1px 1px rgba(0,0,0,0.2);
      box-shadow: 0 4px 6px rgba(0,0,0,0.1);
    }

    .btn::before {
      content: '';
      position: absolute;
      top: 0;
      left: -100%;
      width: 100%;
      height: 100%;
      background: linear-gradient(90deg, transparent, rgba(255,255,255,0.2), transparent);
      transition: 0.5s;
    }

    .btn:hover::before {
      left: 100%;
    }

    .btn-primary {
      background: var(--primary-color);
      color: var(--white);
      background: linear-gradient(135deg, var(--primary-color) 0%, var(--primary-dark) 100%);
    }

    .btn-primary:hover {
      transform: translateY(-2px);
      box-shadow: 0 6px 12px rgba(0,0,0,0.15);
    }

    .btn-secondary {
      background: transparent;
      color: var(--primary-color);
      border-color: var(--primary-color);
      background: linear-gradient(135deg, rgba(255,255,255,0.9) 0%, rgba(255,255,255,0.7) 100%);
    }

    .btn-secondary:hover {
      background: var(--primary-color);
      color: var(--white);
      transform: translateY(-2px);
      box-shadow: 0 6px 12px rgba(0,0,0,0.15);
    }

    .btn-icon {
      font-size: 18px;
    }

    .hero-right {
      display: flex;
      justify-content: center;
    }

    .avatar-container {
      position: relative;
      width: 300px;
      height: 300px;
    }

    .hero-avatar {
      width: 100%;
      height: 100%;
      object-fit: cover;
      border-radius: 50%;
      border: 8px solid var(--white);
      box-shadow: var(--shadow-lg);
    }

    .avatar-border {
      position: absolute;
      top: -12px;
      left: -12px;
      right: -12px;
      bottom: -12px;
      border: 2px solid var(--primary-light);
      border-radius: 50%;
      z-index: -1;
    }

    /* Section Styles */
    .section {
      padding: 80px 0;
    }

    .bg-light {
      background: var(--lighter-color);
    }

    .section-header {
      text-align: center;
      margin-bottom: 48px;
    }

    .section-title {
      font-size: 36px;
      font-weight: 700;
      color: var(--primary-color);
      margin-bottom: 16px;
      text-shadow: 0 1px 1px rgba(0,0,0,0.1);
    }

    .section-description {
      font-size: 18px;
      color: var(--text-light);
      max-width: 600px;
      margin: 0 auto;
    }

    /* Courses Section */
    .courses-grid {
      display: grid;
      grid-template-columns: repeat(auto-fill, minmax(300px, 1fr));
      gap: 30px;
    }

    .course-card {
      background: var(--white);
      border-radius: var(--border-radius);
      padding: 24px;
      box-shadow: var(--shadow-md);
      transition: var(--transition);
      display: flex;
      flex-direction: column;
    }

    .course-card:hover {
      transform: translateY(-4px);
      box-shadow: var(--shadow-lg);
    }

    .course-header {
      display: flex;
      justify-content: space-between;
      align-items: center;
      margin-bottom: 16px;
    }

    .course-platform {
      font-size: 14px;
      font-weight: 600;
      color: var(--primary-light);
      text-transform: uppercase;
      letter-spacing: 0.5px;
    }

    .course-year {
      font-size: 14px;
      color: var(--text-light);
    }

    .course-title {
      font-size: 20px;
      font-weight: 600;
      color: var(--primary-color);
      margin-bottom: 12px;
    }

    .course-description {
      color: var(--text-light);
      line-height: 1.6;
      margin-bottom: 20px;
      flex: 1;
    }

    .course-skills {
      display: flex;
      flex-wrap: wrap;
      gap: 8px;
      margin-bottom: 24px;
    }

    .skill-tag {
      background: var(--light-color);
      color: var(--secondary-color);
      padding: 6px 12px;
      border-radius: 20px;
      font-size: 12px;
      font-weight: 500;
    }

    .course-link {
      color: var(--primary-light);
      text-decoration: none;
      font-weight: 600;
      font-size: 14px;
      display: inline-flex;
      align-items: center;
      gap: 8px;
      transition: var(--transition);
      padding-top: 16px;
      border-top: 1px solid var(--border-color);
      background: rgba(52, 152, 219, 0.05);
      padding: 10px 16px;
      border-radius: 6px;
      margin-top: auto;
    }

    .course-link:hover {
      color: var(--accent-color);
      background: rgba(52, 152, 219, 0.1);
    }

    /* Projects Section */
    .projects-grid {
      display: grid;
      grid-template-columns: repeat(auto-fill, minmax(300px, 1fr));
      gap: 30px;
    }

    .project-card {
      background: var(--white);
      border-radius: var(--border-radius);
      padding: 24px;
      box-shadow: var(--shadow-md);
      transition: var(--transition);
    }

    .project-card:hover {
      transform: translateY(-4px);
      box-shadow: var(--shadow-lg);
    }

    .project-type {
      font-size: 12px;
      font-weight: 600;
      color: var(--primary-light);
      text-transform: uppercase;
      letter-spacing: 0.5px;
      margin-bottom: 12px;
    }

    .project-title {
      font-size: 20px;
      font-weight: 600;
      color: var(--primary-color);
      margin-bottom: 12px;
    }

    .project-description {
      color: var(--text-light);
      line-height: 1.6;
      margin-bottom: 20px;
    }

    .project-roles {
      display: flex;
      flex-wrap: wrap;
      gap: 8px;
      margin-bottom: 20px;
    }

    .role {
      background: var(--light-color);
      color: var(--secondary-color);
      padding: 6px 12px;
      border-radius: 20px;
      font-size: 12px;
      font-weight: 500;
    }

    .project-links {
      display: flex;
      flex-wrap: wrap;
      gap: 12px;
    }

    .project-link {
      background: var(--primary-color);
      color: var(--white);
      text-decoration: none;
      padding: 8px 16px;
      border-radius: var(--border-radius-sm);
      font-size: 14px;
      font-weight: 500;
      display: inline-flex;
      align-items: center;
      gap: 6px;
      transition: var(--transition);
      background: linear-gradient(135deg, var(--primary-color) 0%, var(--primary-dark) 100%);
      box-shadow: 0 2px 4px rgba(0,0,0,0.1);
    }

    .project-link:hover {
      transform: translateY(-2px);
      box-shadow: 0 4px 8px rgba(0,0,0,0.15);
    }

    .link-icon {
      font-size: 12px;
    }

    /* Practice Section */
    .practice-content {
      background: var(--white);
      border-radius: var(--border-radius);
      overflow: hidden;
      box-shadow: var(--shadow-md);
    }

    .practice-info {
      display: grid;
      grid-template-columns: 2fr 1fr;
      gap: 40px;
      padding: 40px;
    }

    .practice-title {
      font-size: 24px;
      font-weight: 600;
      color: var(--primary-color);
      margin-bottom: 16px;
    }

    .practice-meta {
      display: flex;
      flex-wrap: wrap;
      gap: 16px;
      margin-bottom: 24px;
    }

    .meta-item {
      display: flex;
      align-items: center;
      gap: 6px;
      color: var(--text-light);
      font-size: 14px;
    }

    .practice-description {
      color: var(--text-light);
      line-height: 1.6;
      margin-bottom: 32px;
    }

    .practice-tasks h4 {
      font-size: 18px;
      font-weight: 600;
      color: var(--primary-color);
      margin-bottom: 16px;
    }

    .tasks-list {
      display: grid;
      gap: 12px;
    }

    .task {
      display: flex;
      align-items: center;
      gap: 12px;
    }

    .task-icon {
      color: var(--primary-light);
      font-weight: 600;
    }

    .task-text {
      color: var(--text-color);
    }

    .practice-media {
      display: flex;
      flex-direction: column;
      gap: 24px;
    }

    .practice-image-wrapper {
      border-radius: var(--border-radius);
      overflow: hidden;
      height: 200px;
    }

    .practice-image {
      width: 100%;
      height: 100%;
      object-fit: cover;
      transition: var(--transition);
    }

    .practice-image-wrapper:hover .practice-image {
      transform: scale(1.05);
    }

    .practice-link {
      display: flex;
      align-items: center;
      gap: 12px;
      background: var(--primary-color);
      color: var(--white);
      text-decoration: none;
      padding: 16px;
      border-radius: var(--border-radius);
      transition: var(--transition);
      background: linear-gradient(135deg, var(--primary-color) 0%, var(--primary-dark) 100%);
      box-shadow: 0 2px 4px rgba(0,0,0,0.1);
    }

    .practice-link:hover {
      transform: translateY(-2px);
      box-shadow: 0 4px 8px rgba(0,0,0,0.15);
    }

    .practice-reflection {
      padding: 40px;
      border-top: 1px solid var(--border-color);
      background: var(--lighter-color);
    }

    .practice-reflection h4 {
      font-size: 18px;
      font-weight: 600;
      color: var(--primary-color);
      margin-bottom: 16px;
    }

    .practice-reflection p {
      color: var(--text-light);
      line-height: 1.6;
    }

    /* Self-Development Section */
    .self-development-grid {
      display: grid;
      grid-template-columns: repeat(auto-fill, minmax(350px, 1fr));
      gap: 30px;
    }

    .development-card {
      background: var(--white);
      border-radius: var(--border-radius);
      padding: 30px;
      box-shadow: var(--shadow-md);
      transition: var(--transition);
    }

    .development-card:hover {
      transform: translateY(-4px);
      box-shadow: var(--shadow-lg);
    }

    .development-card-header {
      margin-bottom: 25px;
    }

    .development-card-title {
      font-size: 22px;
      font-weight: 600;
      color: var(--primary-color);
      margin-bottom: 8px;
    }

    .development-card-subtitle {
      color: var(--text-light);
      font-size: 14px;
      line-height: 1.5;
    }

    .development-progress {
      margin-top: 20px;
    }

    .progress-label {
      display: flex;
      justify-content: space-between;
      align-items: center;
      margin-bottom: 10px;
    }

    .progress-label span:first-child {
      font-weight: 500;
      color: var(--text-color);
      font-size: 16px;
    }

    .progress-percentage {
      font-weight: 700;
      color: var(--primary-light);
      font-size: 18px;
    }

    .progress-bar {
      height: 10px;
      background: var(--light-color);
      border-radius: 5px;
      overflow: hidden;
      position: relative;
    }

    .progress-fill {
      height: 100%;
      background: linear-gradient(90deg, var(--primary-light) 0%, var(--accent-color) 100%);
      border-radius: 5px;
      transition: width 1s ease-in-out;
      position: relative;
      box-shadow: 0 2px 4px rgba(52, 152, 219, 0.3);
    }

    .progress-fill::after {
      content: '';
      position: absolute;
      top: 0;
      left: 0;
      right: 0;
      bottom: 0;
      background: linear-gradient(90deg, transparent, rgba(255,255,255,0.3), transparent);
      animation: shimmer 2s infinite;
    }

    @keyframes shimmer {
      0% { transform: translateX(-100%); }
      100% { transform: translateX(100%); }
    }

    /* About Section */
    .about-grid {
      display: grid;
      grid-template-columns: repeat(auto-fit, minmax(300px, 1fr));
      gap: 30px;
    }

    .about-card {
      background: var(--white);
      border-radius: var(--border-radius);
      padding: 24px;
      box-shadow: var(--shadow-md);
      transition: var(--transition);
    }

    .about-card:hover {
      transform: translateY(-4px);
      box-shadow: var(--shadow-lg);
    }

    .about-card-title {
      font-size: 20px;
      font-weight: 600;
      color: var(--primary-color);
      margin-bottom: 20px;
      padding-bottom: 12px;
      border-bottom: 2px solid var(--light-color);
    }

    .about-card-content {
      display: flex;
      flex-direction: column;
      gap: 20px;
    }

    .info-item {
      display: flex;
      flex-direction: column;
      gap: 4px;
    }

    .info-label {
      font-size: 14px;
      color: var(--text-light);
      font-weight: 500;
    }

    .info-value {
      color: var(--text-color);
      line-height: 1.5;
    }

    .skills-category h4 {
      font-size: 16px;
      font-weight: 600;
      color: var(--primary-color);
      margin-bottom: 12px;
    }

    .skills-list {
      display: flex;
      flex-wrap: wrap;
      gap: 8px;
    }

    .skill-item {
      background: var(--light-color);
      color: var(--secondary-color);
      padding: 6px 12px;
      border-radius: 20px;
      font-size: 12px;
      font-weight: 500;
    }

    .contact-item {
      display: flex;
      align-items: center;
      gap: 16px;
      padding: 12px;
      background: var(--light-color);
      border-radius: var(--border-radius-sm);
      text-decoration: none;
      color: var(--text-color);
      transition: var(--transition);
    }

    .contact-item:hover {
      background: var(--primary-color);
      color: var(--white);
      transform: translateY(-2px);
      box-shadow: 0 4px 8px rgba(0,0,0,0.1);
    }

    .contact-icon {
      font-size: 20px;
      min-width: 24px;
      text-align: center;
    }

    .contact-info {
      display: flex;
      flex-direction: column;
    }

    .contact-name {
      font-weight: 600;
      font-size: 14px;
    }

    .contact-detail {
      font-size: 12px;
      color: var(--text-light);
      margin-top: 2px;
    }

    .contact-item:hover .contact-detail {
      color: rgba(255, 255, 255, 0.9);
    }

    /* Footer */
    .footer {
      background: var(--primary-color);
      color: var(--white);
      padding: 60px 0 30px;
      background: linear-gradient(135deg, var(--primary-color) 0%, var(--primary-dark) 100%);
    }

    .footer-content {
      display: flex;
      flex-direction: column;
      gap: 40px;
    }

    .footer-info {
      display: flex;
      flex-direction: column;
      align-items: flex-start;
    }

    .footer-logo {
      display: flex;
      flex-direction: column;
      margin-bottom: 20px;
    }

    .footer-logo-text {
      font-size: 24px;
      font-weight: 700;
      margin-bottom: 4px;
      text-shadow: 0 1px 1px rgba(0,0,0,0.2);
    }

    .footer-subtitle {
      font-size: 14px;
      opacity: 0.9;
    }

    .footer-text {
      opacity: 0.8;
      line-height: 1.6;
      max-width: 400px;
    }

    .footer-nav {
      display: flex;
      flex-wrap: wrap;
      gap: 16px;
      justify-content: center;
    }

    .footer-nav-link {
      background: rgba(255, 255, 255, 0.1);
      color: var(--white);
      border: none;
      padding: 8px 20px;
      border-radius: 20px;
      font-size: 14px;
      cursor: pointer;
      transition: var(--transition);
      font-weight: 500;
      text-shadow: 0 1px 1px rgba(0,0,0,0.2);
    }

    .footer-nav-link:hover {
      background: rgba(255, 255, 255, 0.2);
      transform: translateY(-2px);
      box-shadow: 0 4px 8px rgba(0,0,0,0.1);
    }

    .footer-bottom {
      text-align: center;
      padding-top: 30px;
      border-top: 1px solid rgba(255, 255, 255, 0.1);
    }

    .footer-bottom p {
      opacity: 0.7;
      margin-bottom: 8px;
    }

    .footer-graduation {
      font-size: 14px;
      opacity: 0.6;
    }

    /* Responsive Design */
    @media (max-width: 992px) {
      .hero-content {
        grid-template-columns: 1fr;
        gap: 40px;
        text-align: center;
      }
      
      .hero-actions {
        justify-content: center;
      }
      
      .avatar-container {
        width: 250px;
        height: 250px;
        margin: 0 auto;
      }
      
      .practice-info {
        grid-template-columns: 1fr;
        gap: 30px;
      }
      
      .main-nav {
        gap: 20px;
      }
      
      .self-development-grid {
        grid-template-columns: repeat(auto-fill, minmax(300px, 1fr));
      }
    }

    @media (max-width: 768px) {
      .main-nav {
        display: none;
      }
      
      .mobile-menu-btn {
        display: block;
      }
      
      .hero-title {
        font-size: 36px;
      }
      
      .hero-stats {
        flex-direction: column;
        gap: 20px;
      }
      
      .section-title {
        font-size: 28px;
      }
      
      .section-description {
        font-size: 16px;
      }
      
      .hero-actions {
        flex-direction: column;
      }
      
      .btn {
        width: 100%;
        justify-content: center;
      }
      
      .practice-info {
        padding: 24px;
      }
      
      .footer-nav {
        flex-direction: column;
        align-items: center;
      }
      
      .footer-nav-link {
        width: 200px;
        text-align: center;
      }
      
      .self-development-grid {
        grid-template-columns: 1fr;
      }
    }

    @media (max-width: 480px) {
      .container {
        padding: 0 16px;
      }
      
      .hero-title {
        font-size: 28px;
      }
      
      .hero-subtitle {
        font-size: 16px;
      }
      
      .section {
        padding: 60px 0;
      }
      
      .course-card,
      .project-card,
      .about-card,
      .development-card {
        padding: 20px;
      }
      
      .courses-grid,
      .projects-grid {
        grid-template-columns: 1fr;
      }
      
      .practice-info {
        padding: 20px;
      }
      
      .development-card-title {
        font-size: 20px;
      }
    }
  `]
})
export class AppComponent {
  currentYear = new Date().getFullYear();
  mobileMenuOpen = false;
  activeSection = 'home';

  constructor() {
    window.addEventListener('scroll', () => this.updateActiveSection());
  }

  updateActiveSection() {
    const sections = ['home', 'courses', 'projects', 'practice', 'self-development', 'about'];
    const scrollPosition = window.scrollY + 100;

    for (const section of sections) {
      const element = document.getElementById(section);
      if (element) {
        const offsetTop = element.offsetTop;
        const offsetBottom = offsetTop + element.offsetHeight;

        if (scrollPosition >= offsetTop && scrollPosition < offsetBottom) {
          this.activeSection = section;
          break;
        }
      }
    }
  }

  scrollToSection(sectionId: string) {
    const element = document.getElementById(sectionId);
    if (element) {
      const headerHeight = 80;
      const elementPosition = element.offsetTop - headerHeight;
      
      window.scrollTo({
        top: elementPosition,
        behavior: 'smooth'
      });
      
      this.activeSection = sectionId;
    }
  }

  toggleMobileMenu() {
    this.mobileMenuOpen = !this.mobileMenuOpen;
  }
}