# role based required skills map
role_skills_map = {
    "Frontend Developer": ["HTML", "CSS", "JavaScript", "React"],
    "React Developer": ["JavaScript", "React", "Redux"],
    "UI Developer": ["HTML", "CSS", "Bootstrap", "Figma"],
    "Full Stack Developer": ["HTML", "CSS", "JavaScript", "React", "Node", "Express", "MySQL"],
    "Java Developer": ["Java", "Spring Boot", "MySQL"]
}


def calculate_match_percent(job_title, user_skills):
    required_skills = role_skills_map.get(job_title, [])

    if len(required_skills) == 0:
        return 0

    match_count = 0

    for skill in required_skills:
        if skill.lower() in [s.strip().lower() for s in user_skills]:
            match_count += 1

    percent = round((match_count / len(required_skills)) * 100)
    return percent