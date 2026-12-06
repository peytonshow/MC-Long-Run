StartupEvents.modifyCreativeTab('minecraft:tools_and_utilities', event => {
    // event.addAfter('minecraft:stone_hoe', [
    //     'minecraft:copper_hoe',
    //     'minecraft:copper_axe',
    //     'minecraft:copper_pickaxe',
    //     'minecraft:copper_shovel'

    // ])
    event.addAfter('minecraft:golden_hoe', [
        'utopia:platinum_hoe',
        'utopia:platinum_axe',
        'utopia:platinum_pickaxe',
        'utopia:platinum_shovel'
    ])

    event.addAfter('minecraft:shears', [
        'utopia:hammer',
    ])

    event.add(
        'utopia:builder_ax',
        'utopia:builder_pickax',
    )
})

StartupEvents.modifyCreativeTab('minecraft:combat', event => {
    // event.addAfter('minecraft:stone_sword', [
    //     'minecraft:copper_sword'
    // ])
    // event.addAfter('minecraft:stone_axe',[
    //     'minecraft:copper_axe'
    // ])
    event.addAfter('minecraft:golden_sword', [
        'utopia:platinum_sword'
    ])
    event.addAfter('minecraft:diamond_axe',[
        'utopia:platinum_axe'
    ])

    event.addAfter('minecraft:mace',[
        'utopia:sharket_axe',
        'utopia:classicnium_axe',
        'utopia:pencil',
    ])

    event.addAfter('minecraft:chainmail_boots',[
        'utopia:studded_boots',
        'utopia:studded_leggings',
        'utopia:studded_chestplate',
        'utopia:studded_helmet',
    ])

    event.addAfter('minecraft:turtle_helmet',[
        'utopia:crown',
        'utopia:shattering_crown',
    ])
})

StartupEvents.modifyCreativeTab('minecraft:building_blocks', event => {
    event.addAfter('minecraft:smooth_stone', 'utopia:smooth_stone_stairs')
    event.addAfter('minecraft:smooth_stone_slab', 'utopia:smooth_stone_wall')


    event.addAfter('minecraft:deepslate_tile_wall', [
        'utopia:polished_flint',
        'utopia:polished_flint_stairs',
        'utopia:polished_flint_slab',
        'utopia:polished_flint_wall'
    ])
    event.addAfter('minecraft:emerald_block', [
        'utopia:ruby_block',
    ])
    event.addAfter('minecraft:lapis_block', [
        'utopia:moissanite_block',
    ])
    event.addAfter('minecraft:amethyst_block', [
        'utopia:neon_block',
    ])
    event.add([
        'utopia:block_of_plastic',
        'utopia:computanian',
        'utopia:computer_block',
        'utopia:computer_block_terminal',
        'utopia:computer_block_coding',
        'utopia:computer_block_data',
        'utopia:computer_block_space',
        'utopia:computer_block_badsignal',
        'utopia:broken_computer',
        'utopia:tan_block_of_plastic',
        'utopia:tan_computanian',
        'utopia:tan_computer_block',
        'utopia:tan_computer_block_terminal',
        'utopia:tan_computer_block_coding',
        'utopia:tan_computer_block_data',
        'utopia:tan_computer_block_space',
        'utopia:tan_computer_block_badsignal',
        'utopia:tan_broken_computer',

        'utopia:block_of_capitalism',
        'utopia:block_of_moderate_capitalism',
        'utopia:block_of_high_capitalism',
        'utopia:block_of_extreme_capitalism',
        'utopia:block_of_hyper_capitalism',

        'utopia:wormwood_paneling',
        'utopia:wormwood_polished',
        'utopia:blastar_polished',
        'utopia:poster_polished',
        'utopia:poster_paneling',
        'utopia:solstice_paneling',
        'utopia:honeywood_polished',
        'utopia:loominum_paneling',
        'utopia:loominum_polished',
        'utopia:spruce_paneling',
        'utopia:spruce_polished',
        'utopia:smithistone_tiles',
        'utopia:smithistone_polished',

        'utopia:degree_law',
        'utopia:degree_defense',
        'utopia:degree_chef',
        'utopia:degree_anthropology',
        'utopia:degree_economics',
    ])
    event.addAfter('minecraft:gilded_blackstone', [
        'utopia:silver_gilded_blackstone',
    ])
})

StartupEvents.modifyCreativeTab('kubejs:kubejs', event => {
	event.remove('utopia:incomplete_netherite_boots','utopia:incomplete_netherite_leggings', 'utopia:incomplete_netherite_chestplate', 'utopia:incomplete_netherite_helmet')
})

StartupEvents.modifyCreativeTab('minecraft:food_and_drinks', event => {
    event.addAfter('minecraft:cooked_beef',['utopia:seasoned_cooked_beef'])
    event.addAfter('minecraft:cooked_porkchop',['utopia:seasoned_cooked_porkchop'])
    event.addAfter('minecraft:cooked_chicken',['utopia:seasoned_cooked_chicken'])
    event.addAfter('minecraft:cooked_mutton',['utopia:seasoned_cooked_mutton'])
    event.addAfter('minecraft:cooked_rabbit',['utopia:seasoned_cooked_rabbit'])
})

StartupEvents.modifyCreativeTab('minecraft:ingredients', event => {
    event.addAfter('minecraft:lapis_lazuli',['utopia:moissanite', 'utopia:graphite_ingot'])
    event.addAfter('minecraft:gold_ingot',['utopia:platinum_ingot'])
    event.addAfter('minecraft:gold_nugget',['utopia:platinum_nugget'])
    event.addAfter('minecraft:clay_ball',['utopia:silica_dust, utopia:plastic_ingot'])
    event.addAfter('minecraft:experience_bottle',['quark:bottled_cloud'])

    event.remove('musketmod:musket_upgrade_smithing_template')
    event.addAfter('minecraft:netherite_upgrade_smithing_template',['utopia:circuit_upgrade_template', 'musketmod:musket_upgrade_smithing_template'])
})
