from django.shortcuts import render


def inicio(request):
    return render(request, 'inscripciones/inicio.html', {'nombre': 'BM-GYM'})
