# from apscheduler.schedulers.background import BackgroundScheduler
from flask import Flask, render_template
# import requests

app = Flask(__name__)

# url = "https://BrsApi.ir/Api/Market/Gold_Currency.php?key=BSc7JbsNPpkxDmviDAUZwVDU2XexGl3d"

# headers = {
#     "User-Agent": "Mozilla/5.0",
#     "Accept": "application/json, text/plain, */*"
# }

# # متغیرهای ذخیره‌سازی داده
# name = None
# price = None


# def call_api():
#     global name, price

#     try:
#         response = requests.get(url, headers=headers)
#         data = response.json()

#         name = data["currency"][0]["name"]
#         price = data["currency"][0]["price"]

#         print("Updated:", name, price)

#     except Exception as e:
#         print("Error:", e)


# # ---- Scheduler ----
# scheduler = BackgroundScheduler()
# scheduler.add_job(call_api, 'interval', hours=12)   # هر 12 ساعت
# scheduler.start()

# # اولین آپدیت قبل از شروع برنامه
# call_api()


# ---- Flask Route ----
@app.route("/")
def index():
    return render_template("index.html")


if __name__ == "__main__":
    app.run(debug=True, port=5000)
