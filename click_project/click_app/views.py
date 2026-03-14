from django.shortcuts import render

# Create your views here.

def render_click(request):
    
    return render(request, 'click.html')
