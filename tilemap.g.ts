// Auto-generated code. Do not edit.
namespace myTiles {
    //% fixedInstance jres blockIdentity=images._tile
    export const transparency16 = image.ofBuffer(hex``);
    //% fixedInstance jres blockIdentity=images._tile
    export const tile1 = image.ofBuffer(hex``);
    //% fixedInstance jres blockIdentity=images._tile
    export const tile2 = image.ofBuffer(hex``);
    //% fixedInstance jres blockIdentity=images._tile
    export const tile3 = image.ofBuffer(hex``);
    //% fixedInstance jres blockIdentity=images._tile
    export const tile4 = image.ofBuffer(hex``);
    //% fixedInstance jres blockIdentity=images._tile
    export const tile5 = image.ofBuffer(hex``);

    helpers._registerFactory("tilemap", function(name: string) {
        switch(helpers.stringTrim(name)) {
            case "level1":
            case "level1":return tiles.createTilemap(hex`100010000f0f090f0f0f0f0b03030303030608010f0f0f0f010f0f0402050505050a11080f0f080f0f090f0407080f0f0912100f090f0f0f08080f04070f090f010f0f010f09010f0f0f0f04070f01090f0f080f0f0f080f0f0d0c04070e0d0f0f090f0f010f0f0f0f0d010407080d0f010f0f0103030303030303020203060f0f0f090f050505050505050202050a0f090f090f0f0f0f0f0f0d090407010d0f010f0f0f0f0f090f0f0d0c130a0e0d0f0f0f0f080f0f090f080f0f09010f0f0f08090f0f09010f0f0f010f0f0f080f0f010f0f0f0f0f0f090f0f090f0f0f090f0f090f09010f090f0f0f0f0f0f090f0f0f0f0f010f0f0f0f01080f0f0f010f0f0f080f0f`, img`
2 2 2 2 2 2 2 . . . . . . . 2 2 
2 2 2 2 2 2 2 . . . . . . . 2 2 
2 2 2 2 2 2 2 . . 2 2 2 2 2 2 2 
2 2 2 2 2 2 2 . . 2 2 2 2 2 2 2 
2 2 2 2 2 2 2 . . 2 2 2 2 2 2 2 
2 2 2 2 2 2 2 . . 2 2 2 2 2 2 2 
2 2 2 2 2 2 2 . . 2 2 2 2 2 2 2 
. . . . . . . . . . . 2 2 2 2 2 
. . . . . . . . . . . 2 2 2 2 2 
2 2 2 2 2 2 2 . . 2 2 2 2 2 2 2 
2 2 2 2 2 2 2 . . 2 2 2 2 2 2 2 
2 2 2 2 2 2 2 2 2 2 2 2 2 2 2 2 
2 2 2 2 2 2 2 2 2 2 2 2 2 2 2 2 
2 2 2 2 2 2 2 2 2 2 2 2 2 2 2 2 
2 2 2 2 2 2 2 2 2 2 2 2 2 2 2 2 
2 2 2 2 2 2 2 2 2 2 2 2 2 2 2 2 
`, [myTiles.transparency16,sprites.castle.tileGrass2,sprites.castle.tilePath5,sprites.castle.tilePath2,sprites.castle.tilePath4,sprites.castle.tilePath8,sprites.castle.tilePath3,sprites.castle.tilePath6,sprites.castle.tileGrass1,sprites.castle.tileGrass3,sprites.castle.tilePath9,sprites.castle.tilePath1,sprites.builtin.forestTiles3,sprites.builtin.forestTiles4,sprites.builtin.forestTiles1,myTiles.tile1,myTiles.tile3,myTiles.tile4,myTiles.tile5,sprites.castle.tilePath7], TileScale.Sixteen);
        }
        return null;
    })

    helpers._registerFactory("tile", function(name: string) {
        switch(helpers.stringTrim(name)) {
            case "transparency16":return transparency16;
            case "myTile":
            case "tile1":return tile1;
            case "myTile0":
            case "tile2":return tile2;
            case "myTile1":
            case "tile3":return tile3;
            case "myTile2":
            case "tile4":return tile4;
            case "myTile3":
            case "tile5":return tile5;
        }
        return null;
    })

}
// Auto-generated code. Do not edit.
