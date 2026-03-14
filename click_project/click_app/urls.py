from django.urls import path
from click_app.views import render_click


urlpatterns = [
    path(route='', view=render_click, name="home"),
]