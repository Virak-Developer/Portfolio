from django.shortcuts import render, redirect
from django.contrib import messages
from .models import (
    PersonalProfile, Education, Skill, Project, Experience,
    Certification, Award, Volunteer, Highlight, Interest,
    Language, Hobby
)
from .forms import ContactForm


def home(request):
    profile = PersonalProfile.objects.first()

    projects_qs = (
        Project.objects.all()
        .prefetch_related("tags")
        .order_by("order", "id")
    )
    experience_qs = (
        Experience.objects.all()
        .prefetch_related("bullets")
        .order_by("order", "id")
    )

    context = {
        "profile": profile,
        "highlights": Highlight.objects.all(),
        "interests": Interest.objects.all(),
        "languages": Language.objects.all(),
        "hobbies": Hobby.objects.all(),
        "education": Education.objects.all(),
        "skills_top": Skill.objects.filter(category="TOP").order_by("-level", "name"),
        "skills_other": Skill.objects.filter(category="OTHER").order_by("-level", "name"),
        "projects": projects_qs,
        "experience": experience_qs,
        "certs": Certification.objects.all(),
        "awards": Award.objects.all(),
        "volunteer": Volunteer.objects.all(),
        "contact_form": ContactForm(),
    }
    return render(request, "portfolio/index.html", context)


def contact_submit(request):
    if request.method != "POST":
        return redirect("/#contact")

    form = ContactForm(request.POST)
    if form.is_valid():
        form.save()
        messages.success(request, "Thanks! Your message has been received.")
    else:
        messages.error(request, "Please correct the errors below.")
    return redirect("/#contact")
