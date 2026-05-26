from django.db import models

class PersonalInfo(models.Model):
    name = models.CharField(max_length=100, default="Bhagyesh Chaudhari")
    title = models.CharField(max_length=100, default="Full Stack Developer")
    subtitles = models.TextField(
        help_text="One subtitle per line. These will loop in the typewriter effect.",
        default="Full Stack Developer\nDjango Developer\nMobile App Developer\nML & Data Analytics Enthusiast"
    )
    email = models.EmailField(default="bhagyeshchaudhari@example.com")
    github = models.URLField(default="https://github.com/bhagyeshchaudhari")
    linkedin = models.URLField(default="https://linkedin.com/in/bhagyeshchaudhari")
    phone = models.CharField(max_length=20, default="+91 XXXXX XXXXX")
    location = models.CharField(max_length=100, default="Maharashtra, India")
    bio = models.TextField(
        default="I am an aspiring Full Stack Developer with hands-on experience in building modern mobile applications, scalable Django systems, and backend REST APIs. I love bridging clean code with visual aesthetics, specializing in React, Flutter, Django, and Node.js. When I'm not writing code, I explore ML algorithms and data analytics frameworks to extract insights."
    )
    avatar_initials = models.CharField(max_length=5, default="BC")
    focus_label = models.CharField(max_length=50, default="Focus Area")
    focus_value = models.CharField(max_length=100, default="Django & Mobile")
    resume = models.FileField(upload_to="resumes/", blank=True, null=True)

    class Meta:
        verbose_name = "Personal Info"
        verbose_name_plural = "Personal Info"

    def __str__(self):
        return f"{self.name} Profile"

    def get_subtitles_list(self):
        """Splits multiline subtitles text into a clean list of strings."""
        if not self.subtitles:
            return []
        return [s.strip() for s in self.subtitles.split('\n') if s.strip()]


class Skill(models.Model):
    CATEGORY_CHOICES = [
        ('frontend', 'Frontend & Interfaces'),
        ('backend', 'Backend & APIs'),
        ('mobile', 'Mobile & Languages'),
        ('tools', 'Tools & Design'),
        ('os', 'Operating Systems'),
        ('analytics', 'Analytics & ML'),
    ]
    
    category = models.CharField(max_length=20, choices=CATEGORY_CHOICES)
    name = models.CharField(max_length=50)
    percentage = models.IntegerField(default=80, help_text="Skill proficiency from 0 to 100")
    order = models.IntegerField(default=0, help_text="Order in which this skill appears")

    class Meta:
        ordering = ['order', 'name']

    def __str__(self):
        return f"{self.name} ({self.get_category_display()})"


class Experience(models.Model):
    role = models.CharField(max_length=100)
    company = models.CharField(max_length=100)
    start_date = models.CharField(max_length=50, help_text="e.g. Jan 2024")
    end_date = models.CharField(max_length=50, default="Present", help_text="e.g. Present or Dec 2024")
    description = models.TextField()
    technologies = models.CharField(max_length=255, help_text="Comma-separated technologies, e.g. React, Django")
    order = models.IntegerField(default=0, help_text="Order of listing (smaller first)")

    class Meta:
        ordering = ['order', '-id']

    def __str__(self):
        return f"{self.role} at {self.company}"

    def get_tech_list(self):
        """Splits comma separated tech tags into a clean list."""
        if not self.technologies:
            return []
        return [t.strip() for t in self.technologies.split(',') if t.strip()]


class Project(models.Model):
    title = models.CharField(max_length=100)
    project_type = models.CharField(max_length=100, help_text="e.g. Django + Flutter")
    description = models.TextField()
    emoji = models.CharField(max_length=10, default="💻", help_text="Single emoji for card thumbnail")
    tech_stack = models.CharField(max_length=255, help_text="Comma-separated tech badges")
    github_url = models.URLField(blank=True, null=True)
    live_url = models.URLField(blank=True, null=True)
    order = models.IntegerField(default=0)

    class Meta:
        ordering = ['order', 'id']

    def __str__(self):
        return self.title

    def get_tech_list(self):
        if not self.tech_stack:
            return []
        return [t.strip() for t in self.tech_stack.split(',') if t.strip()]


class ContactMessage(models.Model):
    name = models.CharField(max_length=100)
    email = models.EmailField()
    message = models.TextField()
    created_at = models.DateTimeField(auto_now_add=True)

    class Meta:
        ordering = ['-created_at']

    def __str__(self):
        return f"Message from {self.name} ({self.email})"
