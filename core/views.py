from django.shortcuts import render
from django.http import JsonResponse
import json
from .models import PersonalInfo, Skill, Experience, Project, ContactMessage

def index(request):
    """Main portfolio page fetching dynamic records from models."""
    # Get or create fallback personal info
    personal_info = PersonalInfo.objects.first()
    if not personal_info:
        # Fallback values if database is empty
        personal_info = PersonalInfo(
            name="Bhagyesh Chaudhari",
            title="Full Stack Developer",
            subtitles="Full Stack Developer\nDjango Developer\nMobile App Developer\nML & Data Analytics Enthusiast",
            email="bhagyeshchaudhari@example.com",
            github="https://github.com/bhagyeshchaudhari",
            linkedin="https://linkedin.com/in/bhagyeshchaudhari",
            phone="+91 XXXXX XXXXX",
            location="Maharashtra, India",
            bio="I am an aspiring Full Stack Developer with hands-on experience in building modern mobile applications, scalable Django systems, and backend REST APIs. I love bridging clean code with visual aesthetics, specializing in React, Flutter, Django, and Node.js. When I'm not writing code, I explore ML algorithms and data analytics frameworks to extract insights.",
            avatar_initials="BC",
            focus_label="Focus Area",
            focus_value="Django & Mobile"
        )
        # Note: We don't save here to avoid creating multiple rows on simple page loads, 
        # but the admin screen will allow the user to save it.

    # Fetch skills and group by category
    skills = Skill.objects.all()
    skills_by_category = {
        'frontend': skills.filter(category='frontend'),
        'backend': skills.filter(category='backend'),
        'mobile': skills.filter(category='mobile'),
        'tools': skills.filter(category='tools'),
        'os': skills.filter(category='os'),
        'analytics': skills.filter(category='analytics'),
    }

    # If database is completely empty of skills, use a default list to populate it
    if not skills.exists():
        default_skills = [
            # Frontend
            ('frontend', 'React.js', 90, 1),
            ('frontend', 'HTML5', 95, 2),
            ('frontend', 'CSS3', 95, 3),
            ('frontend', 'JavaScript', 90, 4),
            ('frontend', 'TailwindCSS', 88, 5),
            # Backend
            ('backend', 'Django', 85, 1),
            ('backend', 'Node.js', 80, 2),
            ('backend', 'REST APIs', 85, 3),
            ('backend', 'PostgreSQL', 78, 4),
            ('backend', 'SQL', 80, 5),
            # Mobile
            ('mobile', 'Flutter', 85, 1),
            ('mobile', 'React Native', 75, 2),
            ('mobile', 'Python', 90, 3),
            ('mobile', 'Java', 80, 4),
            ('mobile', 'C++', 82, 5),
            # Tools
            ('tools', 'Git / GitHub', 88, 1),
            ('tools', 'Figma', 80, 2),
            ('tools', 'VS Code', 92, 3),
            # OS
            ('os', 'Windows', 90, 1),
            ('os', 'Linux', 82, 2),
            ('os', 'macOS', 85, 3),
            # Analytics
            ('analytics', 'Power BI', 80, 1),
            ('analytics', 'Scikit-learn', 75, 2),
            ('analytics', 'Pandas', 82, 3),
            ('analytics', 'Numpy', 80, 4),
        ]
        for cat, name, pct, order in default_skills:
            Skill.objects.create(category=cat, name=name, percentage=pct, order=order)
        skills = Skill.objects.all()
        skills_by_category = {
            'frontend': skills.filter(category='frontend'),
            'backend': skills.filter(category='backend'),
            'mobile': skills.filter(category='mobile'),
            'tools': skills.filter(category='tools'),
            'os': skills.filter(category='os'),
            'analytics': skills.filter(category='analytics'),
        }

    # Fetch experiences
    experiences = Experience.objects.all()
    if not experiences.exists():
        default_exp = [
            ("Full Stack Developer Intern", "Chordz Technologies Pvt Ltd", "Jan 2024", "Present", "Developed cross-platform mobile application interfaces using Flutter and managed full-stack integrations. Collaborated on Python/Django backends and Node.js APIs to ensure responsive data communication and optimal server loads.", "Flutter, Django, Node.js, REST API", 1),
            ("Frontend Developer Intern", "Zidio Pvt Ltd", "Jul 2023", "Dec 2023", "Built scalable, highly interactive eCommerce storefront views using React.js. Worked in a team to optimize rendering performance, reduce bundle load times, and implement complex visual layouts across diverse browser footprints.", "React, JavaScript, Tailwind CSS, Figma", 2),
            ("Community Tech Volunteer", "Digital Literacy Campaign", "2022", "2023", "Provided digital literacy tutoring and developed basic websites for community centers. Conducted coding workshops on HTML/CSS for local community members.", "HTML, CSS, Web Development", 3),
        ]
        for role, company, start, end, desc, tech, order in default_exp:
            Experience.objects.create(role=role, company=company, start_date=start, end_date=end, description=desc, technologies=tech, order=order)
        experiences = Experience.objects.all()

    # Fetch projects
    projects = Project.objects.all()
    if not projects.exists():
        default_proj = [
            ("Smart Fitness Planner", "Django + Flutter", "AI-driven workout recommendation engine tracking daily calorie targets, user activity schedules, and dynamic progress maps.", "🏋️‍♂️", "Django, Flutter, ML, SQLite", 1),
            ("Stock Prediction System", "Machine Learning", "Financial tracker predicting asset market trends using LSTM and historic ticker indicators. Uses visual graphs.", "📈", "Python, TensorFlow, Pandas, Streamlit", 2),
            ("IoT Device Clustering", "Data Science", "Clustering techniques applied to IoT hubs in simulated environments to optimize network packet routes and resource conservation.", "🌐", "K-Means, Python, NetworkX", 3),
            ("Corporate Transport & IT Website", "Django + Web", "Full enterprise scale solution with responsive booking grids, live vehicle telemetry feeds, and custom invoice generators.", "🏢", "Django, Bootstrap, PostgreSQL", 4),
        ]
        for title, p_type, desc, emoji, tech, order in default_proj:
            Project.objects.create(title=title, project_type=p_type, description=desc, emoji=emoji, tech_stack=tech, order=order)
        projects = Project.objects.all()

    context = {
        'profile': personal_info,
        'skills_by_category': skills_by_category,
        'experiences': experiences,
        'projects': projects,
    }
    return render(request, 'core/index.html', context)


def contact(request):
    """Handle contact form submissions, saving messages to database."""
    if request.method == 'POST':
        try:
            data = json.loads(request.body)
            name = data.get('name', '').strip()
            email = data.get('email', '').strip()
            message = data.get('message', '').strip()

            if not all([name, email, message]):
                return JsonResponse({'success': False, 'error': 'All fields are required.'})

            # Save message to database
            ContactMessage.objects.create(name=name, email=email, message=message)

            # Also output to stdout / console
            print(f"\n📧 New DB Saved Contact Message\nFrom: {name} <{email}>\nMessage: {message}\n")

            return JsonResponse({'success': True, 'message': 'Message received and saved! I\'ll get back to you soon.'})
        except Exception as e:
            return JsonResponse({'success': False, 'error': str(e)})

    return JsonResponse({'success': False, 'error': 'Invalid request method.'})
