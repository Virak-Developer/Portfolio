from django.contrib import admin
from .models import (
    PersonalProfile, Highlight, Interest, Language, Hobby,
    Education, Skill, ProjectTag, Project,
    Experience, ExperienceBullet, Certification, Award, Volunteer,
    ContactMessage
)

class ExperienceBulletInline(admin.TabularInline):
    model = ExperienceBullet
    extra = 1

@admin.register(Experience)
class ExperienceAdmin(admin.ModelAdmin):
    list_display = ("role", "company", "period", "order")
    list_editable = ("order",)
    inlines = [ExperienceBulletInline]

@admin.register(Project)
class ProjectAdmin(admin.ModelAdmin):
    list_display = ("title", "order")
    list_editable = ("order",)
    filter_horizontal = ("tags",)

@admin.register(Skill)
class SkillAdmin(admin.ModelAdmin):
    list_display = ("name", "category", "level")
    list_filter = ("category",)
    search_fields = ("name",)

admin.site.register(PersonalProfile)
admin.site.register(Highlight)
admin.site.register(Interest)
admin.site.register(Language)
admin.site.register(Hobby)
admin.site.register(Education)
admin.site.register(ProjectTag)
admin.site.register(Certification)
admin.site.register(Award)
admin.site.register(Volunteer)
admin.site.register(ContactMessage)
