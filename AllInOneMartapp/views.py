from .models import Product, Wishlist
from django.contrib import messages
from django.shortcuts import get_object_or_404
from django.shortcuts import redirect, render
from django.contrib.auth.forms import UserCreationForm
from AllInOneMartapp.forms import ProductForm
from AllInOneMartapp.forms import ProductForm
from AllInOneMartapp.models import Product
# Create your views here.
def layout(request):
    return render (request ,"base.html")
def index(request):
    return render (request,"index.html")
def category(request):
    return render (request,"categories.html")
def cart(request):
    return render (request,"cart.html")

def add_to_wishlist(request, product_id):
    wishlist = request.session.get('wishlist', [])
    product_id = int(product_id)

    if product_id not in wishlist:
        wishlist.append(product_id)

    request.session['wishlist'] = wishlist
    request.session.modified = True

    return redirect(request.META.get('HTTP_REFERER', 'all_items'))

def remove_from_wishlist(request, product_id):
    wishlist = request.session.get('wishlist', [])
    product_id = int(product_id)

    if product_id in wishlist:
        wishlist.remove(product_id)

    request.session['wishlist'] = wishlist
    request.session.modified = True

    return redirect('wishlist')

def wishlist_view(request):
    wishlist = request.session.get('wishlist', [])
    print("WISHLIST SESSION:", wishlist)  # DEBUG

    products = Product.objects.filter(id__in=wishlist)
    return render(request, 'wishlist.html', {'products': products})



def all_items(request):
    products = Product.objects.all()
    return render (request,"all_items.html",{'products':products})

def store(request, category):
    products = Product.objects.filter(category__name__icontains=category)
    return render(request, 'category/store.html', {
        'products': products,
        'category': category
    })

def signup(request):
    if request.method =='post':
        form = UserCreationForm(request.post)
        if form.is_valid():
            form.save()
            return render (request, "login")
    else:
        form = UserCreationForm()    
    return render(request,"signup.html",{'form':form})
def product_detail(request, id):
    products = get_object_or_404(Product, id=id)

    wishlist = request.session.get('wishlist', [])
    in_wishlist = id in wishlist

    return render(request, 'store.html', {
        'products': products,
        'in_wishlist': in_wishlist
    })
# admin
def add_product(request):
    if request.method == "POST":
        form = ProductForm(request.POST, request.FILES)
        if form.is_valid():
            form.save()
            messages.success(request, "Product added successfully")
            return redirect('admin/add_product')
        else:
            print(form.errors)  # DEBUG LINE
    else:
        form = ProductForm()

    return render(request, 'admin/add_product.html', {'form': form})

