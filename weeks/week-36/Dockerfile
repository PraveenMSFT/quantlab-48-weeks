# From the repo root, docker build -f weeks/week-36/Dockerfile -t quantlab-demo .
# Then docker run --rm --network none quantlab-demo
FROM python:3.12-slim
WORKDIR /course
COPY weeks/week-36/lab.ipynb weeks/week-36/lab.ipynb
COPY tools/check_course.py tools/check_course.py
USER 65534:65534
# TODO: add a health signal, then design a read-only backup/restore drill.
CMD ["python", "tools/check_course.py", "--week", "36", "--run"]
