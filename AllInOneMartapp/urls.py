from django.urls import path
from AllInOneMartapp import views

urlpatterns = [
    path('base',views.layout,name="base"),
    path('',views.index,name="index"),
    path('cart/',views.cart,name="cart"),
    path('category/',views.category,name="category"),
    path('wishlist/', views.wishlist_view, name='wishlist'),
    path('wishlist/add/<int:product_id>/', views.add_to_wishlist, name='add_to_wishlist'),
    path('wishlist/remove/<int:product_id>/', views.remove_from_wishlist, name='remove_from_wishlist'),
    path('addproduct/',views.add_product,name="add_product"),
    path('allitems/',views.all_items,name="all_items"),
    path('store/<str:category>/', views.store, name='store'),
    path('signup/',views.signup,name="signup"),
    path('product_detail/',views.product_detail,name="product_detail"),

]