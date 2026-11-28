import random
from flask import Flask, render_template, jsonify, request

app = Flask(__name__)


@app.route("/")
def home():
	return render_template("index.html")


@app.route("/generate", methods=["POST"])
def generate():
	data = request.get_json()

	names = data.get("names", [])
	amount = data.get("amount", 1)

	if not isinstance(names, list):
		return jsonify({"error": "Invalid names."}), 400

	names = [
		name.strip()
		for name in names
		if isinstance(name, str) and name.strip()
	]

	# Remove duplicate names
	names = list(dict.fromkeys(names))

	try:
		amount = int(amount)
	except (ValueError, TypeError):
		return jsonify({"error": "Enter a valid number."}), 400

	if amount < 1:
		return jsonify({"error": "Enter at least 1 name."}), 400

	if amount > len(names):
		return jsonify({
			"error": "You requested more names than you entered."
		}), 400

	picks = random.sample(names, amount)

	return jsonify({"names": picks})


if __name__ == "__main__":
	app.run(debug=True)
