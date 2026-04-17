class Monster extends Phaser.Scene {
    constructor() {
        super("monsterScene");
        this.my = {sprite: {}};  // Create an object to hold sprite bindings

        //Create constants for the monster location
        this.bodyX = 300;
        this.bodyY = 350;    
        this.leftArm= this.bodyX - 90;
        this.rightArm= this.bodyX + 90;
        this.armY=this.bodyY+40;

        this.leftLegX= this.bodyX - 40;
        this.leftLegY = this.bodyY +150;
        this.rightLegX= this.bodyX + 40;
    }

    // Use preload to load art and sound assets before the scene starts running.
    preload() {
        // Assets from Kenny Assets pack "Monster Builder Pack"
        // https://kenney.nl/assets/monster-builder-pack
        this.load.setPath("./assets/");

        // Load sprite atlas
        this.load.atlasXML("monsterParts", "spritesheet_default.png", "spritesheet_default.xml");
        
        // update instruction text
        document.getElementById('description').innerHTML = '<h2>Monster.js<br>S - smile // F - show fangs<br>A - move left // D - move right</h2>'
    }

    create() {
        let my = this.my;   // create an alias to this.my for readability

        // Create the main body sprite
        //
        // this.add.sprite(x,y, "{atlas key name}", "{name of sprite within atlas}")
        //
        // look in spritesheet_default.xml for the individual sprite names
        // You can also download the asset pack and look in the PNG/default folder.
        my.sprite.body = this.add.sprite(this.bodyX, this.bodyY, "monsterParts", "body_greenD.png");
        my.sprite.leftArm=this.add.sprite(this.leftArm, this.armY,"monsterParts", "arm_blueA.png");
        my.sprite.leftArm.flipX=true;
        my.sprite.rightArm=this.add.sprite(this.rightArm, this.armY,"monsterParts", "arm_blueA.png");
        my.sprite.leftLeg=this.add.sprite(this.leftLegX, this.leftLegY,"monsterParts", "leg_darkA.png");
        my.sprite.leftLeg.flipX=true;
        my.sprite.right=this.add.sprite(this.rightLegX, this.leftLegY,"monsterParts", "leg_darkA.png");
        my.sprite.eye=this.add.sprite(this.bodyX, this.bodyY-30,"monsterParts", "eye_red.png");
        my.sprite.lefteye=this.add.sprite(this.bodyX-50, this.bodyY-80,"monsterParts", "detail_yellow_horn_large.png");
        my.sprite.lefteye.flipX=true;
        my.sprite.righteye=this.add.sprite(this.bodyX+50, this.bodyY-80,"monsterParts", "detail_yellow_horn_large.png");
        my.sprite.body = this.add.sprite(this.bodyX, this.bodyY+30, "monsterParts", "mouthA.png");
        
    }

    update() {
        let my = this.my;    // create an alias to this.my for readability

       
    }

}