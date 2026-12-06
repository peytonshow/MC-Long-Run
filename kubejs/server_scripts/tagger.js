ServerEvents.tags('item', event => {
    const addBill = (item) => {
        event.add('utopia:bills', item)
        event.add('utopia:currency', item)
    };
    const addCoin = (item) => {
        event.add('utopia:coins', item)
        event.add('utopia:currency', item)
    };

    const colors = [
        'white', 'light_gray', 'gray', 'black',
        'brown', 'red', 'orange', 'yellow',
        'lime', 'green', 'cyan', 'light_blue',
        'blue', 'purple', 'magenta', 'pink'
    ]

    colors.forEach(color => {
        event.add('utopia:waxed_concrete_powder', `oreganized:waxed_${color}_concrete_powder`)
    })

    // event.removeAllTagsFrom('utopia:used_handcuffs')
    // event.removeAllTagsFrom('utopia:used_shackles')
    event.removeAllTagsFrom('utopia:crown')
    event.removeAllTagsFrom('utopia:shattering_crown')

    const makeWashable = (item) => {
        event.removeAllTagsFrom(item)
        event.add('utopia:washable', item)
    };

    
    event.add('c:hidden_from_recipe_viewers', 'artifacts:artifacts')

    event.add('minecraft:stairs', '#minecraft:concrete_stairs')
    event.add('minecraft:slabs', '#minecraft:concrete_slabs')

    const makeKindaNotSword = (item) => {
        event.removeAllTagsFrom(item)
    };

    makeWashable('utopia:gilded_suit')
    makeWashable('utopia:gilded_pants')
    makeWashable('utopia:gilded_shoes')
    makeWashable('nirvana:deerstalker')
    makeWashable('utopia:detective_suit')
    makeWashable('utopia:detective_pants')
    makeWashable('utopia:detective_shoes')

    event.add('c:hidden_from_recipe_viewers', 'utopia:shattered_crown')


    event.add('c:tools', 'quark:trowel')
    event.add('c:tools/trowel', 'quark:trowel')

    
    event.add('utopia:circuitry', 'utopia:basic_circuit')
    event.add('utopia:circuitry', 'utopia:advanced_circuit')

    event.add('supplementaries:throwable_bricks', 'minecraft:resin_brick')
    event.add('utopia:conductive_material', [
            'minecraft:copper_ingot',
            'minecraft:gold_ingot'
    ] )

    // Transmutable
    event.add('utopia:transmutable_panes', [
        'create:framed_glass_pane',
        'create:horizontal_framed_glass_pane',
        'create:vertical_framed_glass_pane',
        'create:tiled_glass_pane',
        'minecraft:glass_pane'
    ] )
    event.add('utopia:transmutable_glass', [
        'create:framed_glass',
        'create:horizontal_framed_glass',
        'create:vertical_framed_glass',
        'create:tiled_glass',
        'minecraft:glass'
    ] )

    
    event.add('utopia:rare_templates', 'minecraft:netherite_upgrade_smithing_template')
    event.add('utopia:rare_templates', 'oreganized:electrum_upgrade_smithing_template')
    event.add('utopia:rare_templates', 'musketmod:musket_upgrade_smithing_template')

    // kind of works (?)
    event.add('guardvillagers:convertable_guard_items', 'musketmod:musket')
    event.add('guardvillagers:convertable_guard_items', 'musketmod:musket_with_bayonet')
    event.add('guardvillagers:convertable_guard_items', 'musketmod:musket_with_scope')
    event.add('guardvillagers:convertable_guard_items', 'musketmod:blunderbuss')
    event.add('guardvillagers:convertable_guard_items', 'musketmod:pistol')


    event.remove('artifacts:artifacts', [
        'artifacts:everlasting_beef',
        'artifacts:eternal_steak'
    ])

    event.remove('minecraft:enchantable/durability', [
        'utopia:platinum_sword',
        'utopia:platinum_pickaxe',
        'utopia:platinum_axe',
        'utopia:platinum_shovel',
        'utopia:platinum_hoe'
    ])

    addBill('utopia:1_dollar_bill')
    addBill('utopia:5_dollar_bill')
    addBill('utopia:20_dollar_bill')
    addBill('utopia:100_dollar_bill')
    addBill('utopia:500_dollar_bill')

    addCoin('utopia:coin_iron')
    addCoin('utopia:coin_iron_fractional')
    addCoin('utopia:coin_diamond')
    addCoin('utopia:coin_diamond_fractional')
    addCoin('utopia:coin_netherite')
    addCoin('utopia:coin_netherite_fractional')

    makeKindaNotSword('utopia:pencil')

    event.add('utopia:diamonds', [
        'minecraft:diamond', 
        'utopia:moissanite'
    ])

    event.add('utopia:bricks', [
        'minecraft:brick', 
        'minecraft:nether_brick', 
        'supplementaries:ash_brick',
        'minecraft:resin_brick', 
    ])

    event.add('create:pulpifiable', 'farmersdelight:tree_bark')
    event.add('create:upright_on_belt', '#utopia:beakers')

    event.add('utopia:electricity', 'create:experience_nugget')


    event.add('create:upright_on_belt', [
        'utopia:basic_circuit', 
        'utopia:advanced_circuit'
    ] )

    event.add('utopia:coal_blocks', [
        'minecraft:coal_block', 
        'quark:charcoal_block'
    ] )

    event.add('utopia:campfires', [
        'minecraft:campfire', 
        'minecraft:soul_campfire'
    ] )

    event.add('utopia:twine', [
        'supplementaries:rope', 
        'minecraft:string'
    ])

    event.add('utopia:remove_nether_roof', [
        "minecraft:netherrack",
        "minecraft:nether_quartz_ore",
        "minecraft:nether_gold_ore",
        "minecraft:blackstone",
        "minecraft:gravel",
        "minecraft:basalt"
    ] )

    event.add('utopia:upgradable_to_nether_template', [
        "minecraft:host_armor_trim_smithing_template",
        "minecraft:raiser_armor_trim_smithing_template",
        "minecraft:shaper_armor_trim_smithing_template",
        "minecraft:wayfinder_armor_trim_smithing_template"
    ] )

    event.add('utopia:leathers', [
        "minecraft:leather",
        "minecraft:rabbit_hide"
    ] )

    event.add('utopia:bolts', [
        "minecraft:iron_nugget",
        "create:zinc_nugget",
        "create:copper_nugget",
        "create:brass_nugget",
    ] )

    event.add('utopia:metal_beads', [
        "create:copper_nugget",
        "create:zinc_nugget",
        "create:brass_nugget",
        "minecraft:iron_nugget",
        "oreganized:lead_nugget",
    ] )

    event.add('utopia:normal_key', [
        "supplementaries:key",
        "storagedrawers:drawer_key",
        "storagedrawers:quantify_key",
        "storagedrawers:shroud_key",
        "storagedrawers:priority_key"
    ] )

    event.add('utopia:flux', [
        "supplementaries:ash",
        "utopia:silica_dust"
    ] )

    event.add('curios:back', [
        'musketmod:musket',
        'musketmod:musket_with_bayonet',
        'musketmod:musket_with_scope',
        'musketmod:blunderbuss'
    ])
    event.add('curios:belt', 'musketmod:pistol')
    event.add('curios:feet', 'musketmod:pistol')

    // used in recipe decor for decrafting
    event.add('utopia:stone_types/smooth_stone', [
        // "minecraft:smooth_stone",
        "utopia:smooth_stone_wall",
        "utopia:smooth_stone_stairs",
        
    ] )
    event.add('utopia:stone_types/polished_flint', [
        "utopia:polished_flint",
        "utopia:polished_flint_stairs",
        "utopia:polished_flint_wall",
        
    ] )
    event.add('utopia:stone_types/packed_mud', [
        // "minecraft:packed_mud",
        "minecraft:mud_bricks",
        "minecraft:mud_brick_stairs",
        "minecraft:mud_brick_wall",
        "quark:mud_pillar",
        "quark:carved_mud_bricks",
    ] )
    event.add('utopia:stone_types/bricks', [
        // "minecraft:packed_mud",
        "minecraft:bricks",
        "minecraft:brick_stairs",
        "minecraft:brick_wall"
    ] )

    // create buggin'
    event.add('create:stone_types/granite', [
        "minecraft:granite_stairs",
        "minecraft:granite_wall",
        "minecraft:polished_granite",
        "minecraft:polished_granite_stairs"
        
    ] )
    //event.add('create:upright_on_belt', '#c:dusts')

    event.remove('minecraft:needs_stone_tool', 'quark:sturdy_stone')
    event.add('minecraft:needs_iron_tool', 'quark:sturdy_stone')
    event.add('minecraft:mineable/pickaxe', 'quark:sturdy_stone')

    event.add('utopia:burlap', /^nirvana:.*woven_burlap.*$/)

    event.add('utopia:soap', [
        'supplementaries:soap',
        'utopia:beaker_bleach'
    ])

    event.add('utopia:table_lamps', [
        'unusual_furniture:white_table_lamp',
        'unusual_furniture:orange_table_lamp',
        'unusual_furniture:magenta_table_lamp',
        'unusual_furniture:light_blue_table_lamp',
        'unusual_furniture:yellow_table_lamp',
        'unusual_furniture:lime_table_lamp',
        'unusual_furniture:pink_table_lamp',
        'unusual_furniture:gray_table_lamp',
        'unusual_furniture:light_gray_table_lamp',
        'unusual_furniture:cyan_table_lamp',
        'unusual_furniture:purple_table_lamp',
        'unusual_furniture:blue_table_lamp',
        'unusual_furniture:brown_table_lamp',
        'unusual_furniture:green_table_lamp',
        'unusual_furniture:red_table_lamp',
        'unusual_furniture:black_table_lamp'
    ])

    event.add('utopia:sofas', [
        'unusual_furniture:white_sofa',
        'unusual_furniture:orange_sofa',
        'unusual_furniture:magenta_sofa',
        'unusual_furniture:light_blue_sofa',
        'unusual_furniture:yellow_sofa',
        'unusual_furniture:lime_sofa',
        'unusual_furniture:pink_sofa',
        'unusual_furniture:gray_sofa',
        'unusual_furniture:light_gray_sofa',
        'unusual_furniture:cyan_sofa',
        'unusual_furniture:purple_sofa',
        'unusual_furniture:blue_sofa',
        'unusual_furniture:brown_sofa',
        'unusual_furniture:green_sofa',
        'unusual_furniture:red_sofa',
        'unusual_furniture:black_sofa'
    ])

    event.add('utopia:ceiling_lamps', [
        'unusual_furniture:copper_ceiling_lamp',
        'unusual_furniture:oak_ceiling_lamp',
        'unusual_furniture:spruce_ceiling_lamp',
        'unusual_furniture:birch_ceiling_lamp',
        'unusual_furniture:jungle_ceiling_lamp',
        'unusual_furniture:acacia_ceiling_lamp',
        'unusual_furniture:dark_oak_ceiling_lamp',
        'unusual_furniture:mangrove_ceiling_lamp',
        'unusual_furniture:cherry_ceiling_lamp',
        'unusual_furniture:pale_oak_ceiling_lamp',
        'unusual_furniture:poplar_ceiling_lamp',
        'unusual_furniture:bamboo_ceiling_lamp',
        'unusual_furniture:crimson_ceiling_lamp',
        'unusual_furniture:warped_ceiling_lamp'
    ])

    event.add('utopia:tables', [
        'unusual_furniture:oak_table',
        'unusual_furniture:spruce_table',
        'unusual_furniture:birch_table',
        'unusual_furniture:jungle_table',
        'unusual_furniture:acacia_table',
        'unusual_furniture:dark_oak_table',
        'unusual_furniture:mangrove_table',
        'unusual_furniture:cherry_table',
        'unusual_furniture:pale_oak_table',
        'unusual_furniture:poplar_table',
        'unusual_furniture:bamboo_table',
        'unusual_furniture:crimson_table',
        'unusual_furniture:warped_table',
        'unusual_furniture:industrial_table'
    ])

    event.add('utopia:chocolate_candies', [
        'create_confectionery:chocolate_candy',
        'create_confectionery:chocolate_candy_1',
        'create_confectionery:chocolate_candy_2',
        'create_confectionery:chocolate_candy_3',
        'create_confectionery:black_chocolate_candy',
        'create_confectionery:black_chocolate_candy_1',
        'create_confectionery:black_chocolate_candy_2',
        'create_confectionery:black_chocolate_candy_3',
        'create_confectionery:white_chocolate_candy',
        'create_confectionery:white_chocolate_candy_1',
        'create_confectionery:white_chocolate_candy_2',
        'create_confectionery:white_chocolate_candy_3',
        'create_confectionery:ruby_chocolate_candy',
        'create_confectionery:ruby_chocolate_candy_1',
        'create_confectionery:ruby_chocolate_candy_2',
        'create_confectionery:ruby_chocolate_candy_3'
    ])

    event.add('utopia:chocolate_blocks', [
        'create_confectionery:chocolate_bricks',
        'create_confectionery:chocolate_bricks_stairs',
        'create_confectionery:chocolate_bricks_slab',
        'create_confectionery:black_chocolate_bricks',
        'create_confectionery:black_chocolate_bricks_stairs',
        'create_confectionery:black_chocolate_bricks_slab',
        'create_confectionery:white_chocolate_bricks',
        'create_confectionery:white_chocolate_bricks_stairs',
        'create_confectionery:white_chocolate_bricks_slab',
        'create_confectionery:ruby_chocolate_bricks',
        'create_confectionery:ruby_chocolate_brick_stairs',
        'create_confectionery:ruby_chocolate_brick_slab',
        'create_confectionery:caramel_bricks',
        'create_confectionery:caramel_bricks_stairs',
        'create_confectionery:caramel_bricks_slab'
    ])

    event.add('utopia:gingerbread_blocks', [
        'create_confectionery:gingerbread_block',
        'create_confectionery:gingerbread_stairs',
        'create_confectionery:gingerbread_slab',
        'create_confectionery:gingerbreak_bricks',
        'create_confectionery:gingerbread_brick_stairs',
        'create_confectionery:gingerbread_brick_slab'
    ])

    event.add('utopia:coffee_tables', [
        'unusual_furniture:oak_coffee_table',
        'unusual_furniture:spruce_coffee_table',
        'unusual_furniture:birch_coffee_table',
        'unusual_furniture:jungle_coffee_table',
        'unusual_furniture:acacia_coffee_table',
        'unusual_furniture:dark_oak_coffee_table',
        'unusual_furniture:mangrove_coffee_table',
        'unusual_furniture:cherry_coffee_table',
        'unusual_furniture:pale_oak_coffee_table',
        'unusual_furniture:poplar_coffee_table',
        'unusual_furniture:bamboo_coffee_table',
        'unusual_furniture:crimson_coffee_table',
        'unusual_furniture:warped_coffee_table',
        'unusual_furniture:industrial_coffee_table'
    ])

    event.add('utopia:carts', [
    'astikorcartsredux:oak_supply_cart',
    'astikorcartsredux:spruce_supply_cart',
    'astikorcartsredux:birch_supply_cart',
    'astikorcartsredux:jungle_supply_cart',
    'astikorcartsredux:acacia_supply_cart',
    'astikorcartsredux:dark_oak_supply_cart',
    'astikorcartsredux:mangrove_supply_cart',
    'astikorcartsredux:cherry_supply_cart',
    'astikorcartsredux:pale_oak_supply_cart',
    'astikorcartsredux:poplar_supply_cart',
    'astikorcartsredux:bamboo_supply_cart',
    'astikorcartsredux:crimson_supply_cart',
    'astikorcartsredux:warped_supply_cart',
    'astikorcartsredux:oak_hand_cart',
    'astikorcartsredux:spruce_hand_cart',
    'astikorcartsredux:birch_hand_cart',
    'astikorcartsredux:jungle_hand_cart',
    'astikorcartsredux:acacia_hand_cart',
    'astikorcartsredux:dark_oak_hand_cart',
    'astikorcartsredux:mangrove_hand_cart',
    'astikorcartsredux:cherry_hand_cart',
    'astikorcartsredux:pale_oak_hand_cart',
    'astikorcartsredux:poplar_hand_cart',
    'astikorcartsredux:bamboo_hand_cart',
    'astikorcartsredux:crimson_hand_cart',
    'astikorcartsredux:warped_hand_cart',
    'astikorcartsredux:oak_animal_cart',
    'astikorcartsredux:spruce_animal_cart',
    'astikorcartsredux:birch_animal_cart',
    'astikorcartsredux:jungle_animal_cart',
    'astikorcartsredux:acacia_animal_cart',
    'astikorcartsredux:dark_oak_animal_cart',
    'astikorcartsredux:mangrove_animal_cart',
    'astikorcartsredux:cherry_animal_cart',
    'astikorcartsredux:pale_oak_animal_cart',
    'astikorcartsredux:poplar_animal_cart',
    'astikorcartsredux:bamboo_animal_cart',
    'astikorcartsredux:crimson_animal_cart',
    'astikorcartsredux:warped_animal_cart',
    'astikorcartsredux:oak_plow',
    'astikorcartsredux:spruce_plow',
    'astikorcartsredux:birch_plow',
    'astikorcartsredux:jungle_plow',
    'astikorcartsredux:acacia_plow',
    'astikorcartsredux:dark_oak_plow',
    'astikorcartsredux:mangrove_plow',
    'astikorcartsredux:cherry_plow',
    'astikorcartsredux:pale_oak_plow',
    'astikorcartsredux:poplar_plow',
    'astikorcartsredux:bamboo_plow',
    'astikorcartsredux:crimson_plow',
    'astikorcartsredux:warped_plow',
    'astikorcartsredux:oak_reaper',
    'astikorcartsredux:spruce_reaper',
    'astikorcartsredux:birch_reaper',
    'astikorcartsredux:jungle_reaper',
    'astikorcartsredux:acacia_reaper',
    'astikorcartsredux:dark_oak_reaper',
    'astikorcartsredux:mangrove_reaper',
    'astikorcartsredux:cherry_reaper',
    'astikorcartsredux:pale_oak_reaper',
    'astikorcartsredux:poplar_reaper',
    'astikorcartsredux:bamboo_reaper',
    'astikorcartsredux:crimson_reaper',
    'astikorcartsredux:warped_reaper',
    'astikorcartsredux:oak_seed_drill',
    'astikorcartsredux:spruce_seed_drill',
    'astikorcartsredux:birch_seed_drill',
    'astikorcartsredux:jungle_seed_drill',
    'astikorcartsredux:acacia_seed_drill',
    'astikorcartsredux:dark_oak_seed_drill',
    'astikorcartsredux:mangrove_seed_drill',
    'astikorcartsredux:cherry_seed_drill',
    'astikorcartsredux:pale_oak_seed_drill',
    'astikorcartsredux:poplar_seed_drill',
    'astikorcartsredux:bamboo_seed_drill',
    'astikorcartsredux:crimson_seed_drill',
    'astikorcartsredux:warped_seed_drill'
  ])
})

ServerEvents.tags('block', event => {

    // mod author may be dyslexic (or nobody ever noticed because nobody uses this tag)
    event.add('unusual_furniture:carved_planks', '#unusual_furniture:craved_planks')

    const makeImmovable = (item) => {
        event.add('create:non_movable', item)
        event.add('minecraft:dragon_immune', item)
        event.add('minecraft:wither_immune', item)
        event.add('minecraft:features_cannot_replace', item)
        event.add('nova_structures:explosion_resistand', item)
        event.add('minecraft:lava_pool_stone_cannot_replace', item)
    };
    makeImmovable('selling_bin:selling_bin')

    // ONLY USE WITH TREELIABLE
    // event.add('c:ores', [
    //         "minecraft:diorite",
    //         "minecraft:granite",
    //         "minecraft:andesite",
    //         "minecraft:tuff",
    //         "minecraft:basalt",
    //         "create:limestone",
    //         "create:scoria",
    //         "create:scorchia",
    //         "create:crimsite",
    //         "create:ochrum",
    //         "create:veridium",
    //         "create:asurine",
    //         "minecraft:bone_block",
    //         "minecraft:amethyst_block",
    //         "minecraft:calcite",
    //     ] )

})

ServerEvents.tags('fluid', event => {
    event.add('utopia:molten', [
        "oreganized:molten_lead"
        // All other molten tags are handled by reg
    ] )

    event.add('utopia:sturdy_sheet_fluids', [
        'minecraft:lava',
        'utopia:molten_slag'
    ])
})
