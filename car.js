class Car{
    constructor(x,y,width,height){
        this.x=x;
        this.y=y;
        this.width=width;
        this.height=height;

        //initial speed value 0
        this.speed=0;
        
        //increases the speed value  
        this.accleration=0.2;

        this.maxSpeed = 3;
        this.friction=0.05;
        this.angle =0;
      this.controls= new Controls();

    }

    update(){
        if(this.controls.forward){
            this.speed += this.accleration;
        }
        if(this.controls.reverse){
            this.speed -= this.accleration;
        }
        //limiting the speed to 3
        if(this.speed>this.maxSpeed){
            this.speed=this.maxSpeed
        }

        //setting the minimum speed
        // (-) minus speed indicating going backwards
        // <- less than minus
        if(this.speed <- this.maxSpeed/2){
            this.speed =- this.maxSpeed/2;
        }
        //moving backvard
        if(this.speed>0){
            this.speed -= this.friction;
        }
        //moving foward
        if(this.speed<0){
            this.speed += this.friction;
        }
        
        //to stop the car from moving without touching the keys
        if(Math.abs(this.speed)<this.friction){
            this.speed=0;
        }

        //to stop the car from running in backwards direction
        if(this.speed != 0){
            const flip = this.speed >0? 1:-1;
    
            //left side moving
                if(this.controls.left){
                    
                    this.angle +=0.03*flip
                }
                //right side moving
                if(this.controls.right){
                    this.angle -= 0.03*flip
                }
             }
        //direction moving of car
        this.x -= Math.sin(this.angle)*this.speed;
        this.y -= Math.cos(this.angle)*this.speed;
        
        
    }


    draw(ctx){

        ctx.save();
        ctx.translate(this.x,this.y)
        ctx.rotate(-this.angle)

        ctx.beginPath();
        ctx.rect(
            -this.width/2,
            -this.height/2,
            this.width,
            this.height,
        );
        ctx.fill();
        //to save from happening of infinite translation and rotation
        ctx.restore();
    } 
}