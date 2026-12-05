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
        'utopia:pencil'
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
    event.addAfter('minecraft:experience_bottle',['quark:cloud'])
})
