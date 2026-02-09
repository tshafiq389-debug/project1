document.getElementById("header").innerHTML = `

<header style="background-color: #0A0A0A;">
        <div class="logo">
            <img src="jquery-ui-1.14.1/images/lo-removebg-preview.png" alt="">
            <h1>clear <span>reflection</span></h1>
        </div>
        <ul>
            <li><a href="index1.html"><i class="fas fa-home"></i> home </a></li>
            <li><a href="about.html"><i class="fas fa-user"></i> about</a></li>
            <li><a href="gallary.html"><i class="fas fa-image"></i> gallary</a></li>
            <li><a href="collection.html"><i class="fas fa-layer-group"></i>
            collection</a></li>
            <div class="dropdown">
                <a class="btn btn-secondary dropdown-toggle " href="catagorey.html" role="button" id="dropdownMenuLink"
                    data-bs-toggle="dropdown" aria-expanded="false"
                    style="background-color: #0A0A0A;
;color: #F8F6F1;
; border: none; font-size:20px">
                    <i class="fas fa-th-large"></i> catagorey
                </a>

                <ul class="dropdown-menu" aria-labelledby="dropdownMenuLink">
                    <li><a class="dropdown-item" href="bed.html"><i class="fas fa-bed"></i> bedroom</a></li>
                    <li><a class="dropdown-item" href="living.html"><i class="fas fa-chair"></i> living room</a></li>
                    <li><a class="dropdown-item" href="dress.html"><i class="fas fa-tshirt"></i>
 Dressing room</a></li>
                    <li><a class="dropdown-item" href="bath.html"><i class="fas fa-bath"></i> bathroom</a></li>
                    

                </ul>
            </div>
            <div class="dropdown">
                <a class="btn btn-secondary dropdown-toggle" href="material.html" role="button" id="dropdownMenuLink"
                    data-bs-toggle="dropdown" aria-expanded="false"
                    style="background-color: #0A0A0A;
;v; border: none;font-size:20px">
                    <i class="fas fa-box-open"></i> material
                </a>

                <ul class="dropdown-menu" aria-labelledby="dropdownMenuLink">
                    <li><a class="dropdown-item" href="wooden.html"> Wooden</a></li>
                    <li><a class="dropdown-item" href="arc.html"> Acrylic</a></li>
                    <li><a class="dropdown-item" href="metal.html"> Metal</a></li>
                    <li><a class="dropdown-item" href="deco.html"><i class="fas fa-lightbulb"></i> Decorative</a></li>
                    <li><a class="dropdown-item" href="blue.html"> Bluetooth</a></li>
                    <li><a class="dropdown-item" href="led.html"> LED</a></li>

                </ul>
            </div>
            <li><a href="contect.html"><i class="fas fa-envelope"></i> contact</a></li>
        </ul>
    </header>



`