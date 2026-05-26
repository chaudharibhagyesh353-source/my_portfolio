from django.contrib import admin
from .models import PersonalInfo, Skill, Experience, Project, ContactMessage

@admin.register(PersonalInfo)
class PersonalInfoAdmin(admin.ModelAdmin):
    list_display = ('name', 'title', 'email', 'location')
    
    # Restrict add permission to ensure only one profile exists
    def has_add_permission(self, request):
        if self.model.objects.exists():
            return False
        return super().has_add_permission(request)

    # Restrict delete permission to avoid losing single profile configuration
    def has_delete_permission(self, request, obj=None):
        return False


@admin.register(Skill)
class SkillAdmin(admin.ModelAdmin):
    list_display = ('name', 'category', 'percentage', 'order')
    list_filter = ('category',)
    search_fields = ('name',)
    list_editable = ('percentage', 'order')


@admin.register(Experience)
class ExperienceAdmin(admin.ModelAdmin):
    list_display = ('role', 'company', 'start_date', 'end_date', 'order')
    list_editable = ('order',)
    search_fields = ('role', 'company', 'description')


@admin.register(Project)
class ProjectAdmin(admin.ModelAdmin):
    list_display = ('title', 'project_type', 'emoji', 'order')
    list_editable = ('order',)
    search_fields = ('title', 'description', 'tech_stack')


@admin.register(ContactMessage)
class ContactMessageAdmin(admin.ModelAdmin):
    list_display = ('name', 'email', 'created_at')
    readonly_fields = ('name', 'email', 'message', 'created_at')
    search_fields = ('name', 'email', 'message')
    
    def has_add_permission(self, request):
        return False
