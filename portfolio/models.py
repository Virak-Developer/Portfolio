from django.db import models


class PersonalProfile(models.Model):
    name = models.CharField(max_length=120)
    role = models.CharField(max_length=120)
    email = models.EmailField()
    phone = models.CharField(max_length=60, blank=True)
    location = models.CharField(max_length=120, blank=True)
    website = models.URLField(blank=True)
    github = models.URLField(blank=True)
    linkedin = models.URLField(blank=True)
    resume = models.FileField(upload_to="resume/", blank=True, null=True)
    photo = models.ImageField(upload_to="profile/", blank=True, null=True)
    summary = models.TextField(blank=True)

    def __str__(self):
        return self.name


class Highlight(models.Model):
    text = models.CharField(max_length=255)
    order = models.PositiveIntegerField(default=0)

    class Meta:
        ordering = ["order", "id"]

    def __str__(self):
        return self.text


class Interest(models.Model):
    name = models.CharField(max_length=80)
    order = models.PositiveIntegerField(default=0)

    class Meta:
        ordering = ["order", "id"]

    def __str__(self):
        return self.name


class Language(models.Model):
    name = models.CharField(max_length=80)
    level = models.CharField(max_length=120, blank=True)
    order = models.PositiveIntegerField(default=0)

    class Meta:
        ordering = ["order", "id"]

    def __str__(self):
        return f"{self.name} ({self.level})" if self.level else self.name


class Hobby(models.Model):
    name = models.CharField(max_length=120)
    order = models.PositiveIntegerField(default=0)

    class Meta:
        ordering = ["order", "id"]

    def __str__(self):
        return self.name


class Education(models.Model):
    school = models.CharField(max_length=160)
    degree = models.CharField(max_length=160, blank=True)
    period = models.CharField(max_length=120, blank=True)
    # Show bullet points for details
    details = models.TextField(blank=True, help_text="One item per line")
    order = models.PositiveIntegerField(default=0)

    class Meta:
        ordering = ["order", "id"]

    def details_list(self):
        return [ln.strip() for ln in self.details.splitlines() if ln.strip()]

    def __str__(self):
        return f"{self.school} — {self.degree}" if self.degree else self.school


class Skill(models.Model):
    TOP = "TOP"
    OTHER = "OTHER"
    CATEGORY_CHOICES = [(TOP, "Top"), (OTHER, "Other")]

    name = models.CharField(max_length=120)
    level = models.PositiveIntegerField(default=50)  # 0–100
    category = models.CharField(max_length=8, choices=CATEGORY_CHOICES, default=OTHER)
    order = models.PositiveIntegerField(default=0)

    class Meta:
        ordering = ["-level", "name"]

    def __str__(self):
        return f"{self.name} ({self.level}%)"


class ProjectTag(models.Model):
    name = models.CharField(max_length=80, unique=True)

    class Meta:
        ordering = ["name"]

    def __str__(self):
        return self.name


class Project(models.Model):
    title = models.CharField(max_length=160)
    image_url = models.URLField(blank=True)  # keep it simple; use URL image
    description = models.TextField(blank=True)
    link = models.URLField(blank=True)
    order = models.PositiveIntegerField(default=0)
    tags = models.ManyToManyField(ProjectTag, blank=True)

    class Meta:
        ordering = ["order", "id"]

    def __str__(self):
        return self.title


class Experience(models.Model):
    role = models.CharField(max_length=160)
    company = models.CharField(max_length=160, blank=True)
    period = models.CharField(max_length=120, blank=True)
    order = models.PositiveIntegerField(default=0)

    class Meta:
        ordering = ["order", "id"]

    def __str__(self):
        return f"{self.role} — {self.company}" if self.company else self.role


class ExperienceBullet(models.Model):
    experience = models.ForeignKey(Experience, on_delete=models.CASCADE, related_name="bullets")
    text = models.CharField(max_length=240)
    order = models.PositiveIntegerField(default=0)

    class Meta:
        ordering = ["order", "id"]

    def __str__(self):
        return self.text


class Certification(models.Model):
    text = models.CharField(max_length=200)
    order = models.PositiveIntegerField(default=0)

    class Meta:
        ordering = ["order", "id"]

    def __str__(self):
        return self.text


class Award(models.Model):
    text = models.CharField(max_length=200)
    order = models.PositiveIntegerField(default=0)

    class Meta:
        ordering = ["order", "id"]

    def __str__(self):
        return self.text


class Volunteer(models.Model):
    text = models.CharField(max_length=200)
    order = models.PositiveIntegerField(default=0)

    class Meta:
        ordering = ["order", "id"]

    def __str__(self):
        return self.text


class ContactMessage(models.Model):
    name = models.CharField(max_length=120)
    email = models.EmailField()
    message = models.TextField()
    created_at = models.DateTimeField(auto_now_add=True)

    class Meta:
        ordering = ["-created_at"]

    def __str__(self):
        return f"{self.name} <{self.email}>"
