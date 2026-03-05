from flask import Flask, render_template, request, jsonify
import json
import os

app = Flask(__name__)

FILE = "tasks.json"


def load_tasks():
    if not os.path.exists(FILE):
        return []
    with open(FILE, "r") as f:
        return json.load(f)


def save_tasks(tasks):
    with open(FILE, "w") as f:
        json.dump(tasks, f, indent=4)


@app.route("/")
def index():
    return render_template("index.html")


@app.route("/tasks", methods=["GET"])
def get_tasks():
    return jsonify(load_tasks())


@app.route("/tasks", methods=["POST"])
def add_task():

    data = request.json
    tasks = load_tasks()

    task = {
        "id": len(tasks) + 1,
        "title": data["title"],
        "description": data["description"],
        "status": data["status"],
        "start_date": data["start_date"],
        "end_date": data["end_date"]
    }

    tasks.append(task)

    save_tasks(tasks)

    return jsonify(task)


@app.route("/tasks/<int:task_id>", methods=["PUT"])
def update_task(task_id):

    data = request.json
    tasks = load_tasks()

    for task in tasks:
        if task["id"] == task_id:
            task["title"] = data["title"]
            task["description"] = data["description"]
            task["status"] = data["status"]
            task["start_date"] = data["start_date"]
            task["end_date"] = data["end_date"]

    save_tasks(tasks)

    return jsonify({"status": "updated"})


@app.route("/tasks/<int:task_id>", methods=["DELETE"])
def delete_task(task_id):

    tasks = load_tasks()
    tasks = [t for t in tasks if t["id"] != task_id]

    save_tasks(tasks)

    return jsonify({"status": "deleted"})


if __name__ == "__main__":
    app.run(debug=True)
