var all_available_cards = {

	abattoir:{
		name: 				'abattoir',
		type: 				'structure',
		subtypes: 			['workshop'],
		color: 				['colorless'],
		theme: 				['subtype_animal','subtype_carnivore'],
		needs_theme: 		['subtype_animal','subtype_carnivore'],
		not_theme: 			['type_structure'],
		craft_theme: 		[],
		pick_chance: 		1,
		time: 				1,
		image: 				'cards/abattoir.jpg',
		power: 				false,
		armor: 				0,
		health: 			5,
		abilities: 			{bolster_creature: 1, butcher_animals: 1},
		hero_version: 			{
			theme: 				['subtype_animal','sacrifice_ally_ability','own_death_proc_ability'],
			not_theme: 			['subtype_warrior','resurrect_ability','evade_ability','one_health_creature','fragile_ability','poison_ability','burn_ability','damaging_hero','empower_hero_ability','subtype_fungus'],
			power: 				false,
			armor: 				0,
			health: 			40,
			abilities: 			{bolster_creature: 1, butcher_animals: 1},
		},
		quote: '\"Who wants some steak?\"',
	},
	abbot:{
		name: 				'abbot',
		type: 				'creature',
		subtypes: 			['human','cleric'],
		color: 				['colorless'],
		theme: 				[],
		craft_theme: 		[],
		pick_chance: 		1,
		time: 				1,
		image: 				'cards/abbot.jpg',
		image_position: 	'top',
		power: 				1,
		armor: 				0,
		health: 			7,
		abilities: 			{strike: 1, bolster_all: 1},
		hero_version: 			{
			theme: 				['subtype_cleric','enrage_ability'],
			not_theme: 			['subtype_rogue','burn_ability'],
			power: 				1,
			armor: 				0,
			health: 			40,
			abilities: 			{strike_unit: 1, bolster: 1},
		},
		quote: '\"I will guide the flock.\"',
		max_in_deck: 		2,
	},
	academy:{
		name: 				'academy',
		type: 				'structure',
		subtypes: 			['clerk'],
		color: 				['colorless'],
		theme: 				['subtype_warrior'],
		needs_theme: 		[],
		not_theme: 			[],
		craft_theme: 		[],
		pick_chance: 		1,
		time: 				1,
		image: 				'cards/academy.jpg',
		power: 				false,
		armor: 				0,
		health: 			5,
		abilities: 			{devise_tactic: 4, empower_ally: 4},
		hero_version: 			{
			theme: 				['subtype_warrior'],
			not_theme: 			['resurrect_ability','evade_ability','one_health_creature','fragile_ability','poison_ability','burn_ability','damaging_hero','empower_hero_ability','subtype_tactic'],
			power: 				false,
			armor: 				0,
			health: 			40,
			abilities: 			{devise_tactic: 4, empower_ally: 4},
		},
		quote: '\"You can learn a lot from the tactics once used.\"',
	},
	adder:{
		name: 				'adder',
		type: 				'creature',
		subtypes: 			['animal','serpent'],
		color: 				['colorless'],
		theme: 				[],
		craft_theme: 		[],
		pick_chance: 		1,
		time: 				1,
		image: 				'cards/adder.jpg',
		image_position: 	'top',
		power: 				1,
		armor: 				0,
		health: 			1,
		abilities: 			{strike: 1, venom: 2, evade: 3},
		hero_version: 			{
			theme: 				['subtype_serpent','poison_ability'],
			power: 				1,
			armor: 				0,
			health: 			40,
			abilities: 			{strike_unit: 1, venom: 2, evade: 3},
		},
		quote: '\"They may be small, but their bite is very dangerous.\"',
	},
	adventurers_guild:{
		name: 				'adventurer\'s guild',
		type: 				'structure',
		subtypes: 			['guild'],
		color: 				['colorless'],
		theme: 				[],
		needs_theme: 		[],
		not_theme: 			['subtype_animal','subtype_carnivore','subtype_hoofed','subtype_trunked','active_healing_ability'],
		craft_theme: 		[],
		pick_chance: 		1,
		time: 				1,
		image: 				'cards/adventurers_guild.jpg',
		image_position: 	'bottom',
		power: 				false,
		armor: 				0,
		health: 			8,
		abilities: 			{summon_human: 3, restoring_kills: 1},
		hero_version: 			{
			theme: 				['kill_proc_ability','heal_hero_ability','ally_creature_card_played_proc_ability','hasten_ability'],
			not_theme: 			['resurrect_ability','one_health_creature','fragile_ability','damaging_hero','empower_hero_ability','subtype_undead','subtype_animal','subtype_fungus'],
			power: 				false,
			armor: 				0,
			health: 			40,
			abilities: 			{summon_human: 3, restoring_kills: 1},
		},
		quote: '\"Come and find a new adventure!\"',
	},
	ailith:{
		name: 				'ailith',
		type: 				'creature',
		subtypes: 			['human','warrior'],
		color: 				['colorless'],
		theme: 				[],
		not_theme: 			['subtype_warrior'],
		craft_theme: 		[],
		pick_chance: 		1,
		time: 				1,
		image: 				'cards/ailith.jpg',
		image_position: 	'top',
		power: 				4,
		armor: 				0,
		health: 			12,
		abilities: 			{strike: 1, doom_all: 2, evade: 1},
		hero_version: 			{
			theme: 				['subtype_warrior','doom_ability'],
			not_theme: 			['empower_any_ability','fortify_ability','fragile_ability','subtype_undead','subtype_animal','subtype_fungus','destroy_ability','poison_ability','burn_ability'],
			power: 				2,
			armor: 				0,
			health: 			40,
			abilities: 			{strike_unit: 1, doom: 2, evade: 3},
		},
		quote: '\"She has taken many to the grave.\"',
		unique: true,
	},
	alchemist:{
		name: 				'alchemist',
		type: 				'creature',
		subtypes: 			['human','clerk'],
		color: 				['colorless'],
		theme: 				['subtype_potion'],
		craft_theme: 		[],
		pick_chance: 		1,
		time: 				1,
		image: 				'cards/alchemist.jpg',
		image_position: 	'right',
		power: 				1,
		armor: 				0,
		health: 			5,
		abilities: 			{strike: 1, brew_potion: 5},
		hero_version: 			{
			theme: 				['artifact_death_proc_ability','subtype_clerk','add_artifact_card_to_deck_ability'],
			not_theme: 			['subtype_food','summon_creature_ability'],
			power: 				2,
			armor: 				0,
			health: 			40,
			abilities: 			{strike_unit: 1, brew_potion: 2},
		},
		quote: '\"You never know what the result will be.\"',
	},
	altar_of_fire:{
		name: 				'altar of fire',
		type: 				'artifact',
		subtypes: 			['furniture'],
		color: 				['colorless'],
		theme: 				[],
		needs_theme: 		['burn_ability','sacrifice_ally_ability'],
		not_theme: 			['resurrect_ability','evade_ability','flying_ability','type_structure','subtype_insect'],
		craft_theme: 		[],
		pick_chance: 		1,
		time: 				1,
		image: 				'cards/altar_of_fire.jpg',
		power: 				false,
		armor: 				0,
		health: 			false,
		abilities: 			{reap_ally: 1, burning_deaths: 1},
		quote: '\"Keep the bodies burning!\"',
		max_in_deck: 		1,
	},
	ambush_archer:{
		name: 				'ambush archer',
		type: 				'creature',
		subtypes: 			['human','archer'],
		color: 				['colorless'],
		theme: 				['enemy_played'],
		craft_theme: 		[],
		pick_chance: 		1,
		time: 				1,
		image: 				'cards/ambush_archer.jpg',
		image_position: 	'top',
		power: 				1,
		armor: 				0,
		health: 			5,
		abilities: 			{shoot: 1, shoot_arrivals: 5},
		hero_version: 			{
			theme: 				['subtype_archer','move_enemy_to_hand_ability','enemy_played','damaging_hero'],
			power: 				1,
			armor: 				0,
			health: 			40,
			abilities: 			{shoot_unit: 1, shoot_arrivals: 5},
		},
		quote: '\"I will get them as soon as they come near.\"',
	},
	ambusher:{
		name: 				'ambusher',
		type: 				'creature',
		subtypes: 			['human','rogue'],
		color: 				['colorless'],
		theme: 				['enemy_played'],
		craft_theme: 		[],
		pick_chance: 		1,
		time: 				1,
		image: 				'cards/ambusher.jpg',
		image_position: 	'top',
		power: 				1,
		armor: 				0,
		health: 			4,
		abilities: 			{strike: 1, strike_arrivals: 5, stealth: 1, retreat_on_kill: 1},
		hero_version: 			{
			theme: 				['subtype_archer','move_enemy_to_hand_ability','enemy_unit_card_played_proc_ability','empower_hero_ability'],
			not_theme: 			['subtype_gear','burn_ability','poison_ability','run_away_ability','guard_ability'],
			power: 				1,
			armor: 				0,
			health: 			40,
			abilities: 			{strike_unit: 1, strike_arrivals: 5, hide_on_kill: 1},
		},
		quote: '\"Strike from the shadows.\"',
	},
	apothecary:{
		name: 				'apothecary',
		type: 				'creature',
		subtypes: 			['human','villager'],
		color: 				['colorless'],
		theme: 				[],
		craft_theme: 		[],
		pick_chance: 		1,
		time: 				1,
		image: 				'cards/apothecary.jpg',
		image_position: 	'top',
		power: 				1,
		armor: 				0,
		health: 			5,
		abilities: 			{strike: 1, poison: 1, cleanse: 1},
		hero_version: 			{
			theme: 				['cleanse_ally_ability','poison_ability'],
			not_theme: 			['subtype_animal','subtype_undead','burn_ability','type_structure'],
			power: 				2,
			armor: 				0,
			health: 			40,
			abilities: 			{strike_unit: 1, poison: 1, cleanse: 1},
		},
		quote: '\"I can brew many potions, for whatever you need.\"',
	},
	apprentice:{
		name: 				'apprentice',
		type: 				'creature',
		subtypes: 			['human','mage'],
		color: 				['colorless'],
		theme: 				[],
		craft_theme: 		[],
		pick_chance: 		1,
		time: 				1,
		image: 				'cards/apprentice.jpg',
		image_position: 	'top',
		power: 				false,
		armor: 				0,
		health: 			5,
		abilities: 			{arcane_bolt: 1},
		hero_version: 			{
			theme: 				['subtype_mage','damaging_hero'],
			not_theme: 			['empower_hero_ability','empower_ally_ability'],
			power: 				false,
			armor: 				0,
			health: 			40,
			abilities: 			{arcane_bolt: 2},
		},
		quote: '\"She is starting to learn.\"',
	},
	arachne:{
		name: 				'arachne',
		type: 				'creature',
		subtypes: 			['animal','arachnid'],
		color: 				['colorless'],
		theme: 				[],
		craft_theme: 		[],
		pick_chance: 		1,
		time: 				1,
		image: 				'cards/arachne.jpg',
		power: 				2,
		armor: 				0,
		health: 			8,
		abilities: 			{strike: 1, stunning_touch: 5, trap: 5, feast: 5},
		hero_version: 			{
			theme: 				['stun_ability','empower_hero_ability','subtype_arachnid'],
			not_theme: 			[],
			power: 				1,
			armor: 				0,
			health: 			40,
			abilities: 			{strike_unit: 1, stunning_touch: 3, trap: 3, feast: 1},
		},
		quote: '\"That\'s not so itsy bitsy!"',
		unique: true,
	},
	arcane_bolts:{
		name: 				'arcane bolts',
		type: 				'spell',
		subtypes: 			['arcane'],
		color: 				['colorless'],
		theme: 				['subtype_mage'],
		craft_theme: 		[],
		pick_chance: 		1,
		time: 				1,
		image: 				'cards/arcane_bolts.jpg',
		power: 				false,
		armor: 				0,
		health: 			false,
		abilities: 			{arcane_bolt: 5},
		quote: '\"Release the energy!\"',
		max_in_deck: 		1,
	},
	arcane_druid:{
		name: 				'arcane druid',
		type: 				'creature',
		subtypes: 			['human','cleric','mage'],
		color: 				['colorless'],
		theme: 				[],
		needs_theme: 		['subtype_cleric','subtype_mage'],
		craft_theme: 		[],
		pick_chance: 		1,
		time: 				1,
		image: 				'cards/arcane_druid.jpg',
		image_position: 	'top',
		power: 				false,
		armor: 				0,
		health: 			5,
		abilities: 			{arcane_bolt: 1, heal: 1, cleanse: 1},
		hero_version: 			{
			theme: 				['subtype_cleric','subtype_mage'],
			not_theme: 			['burn_ability','doom_ability'],
			power: 				false,
			armor: 				0,
			health: 			40,
			abilities: 			{arcane_bolt: 1, heal: 1, cleanse: 1},
		},
		quote: '\"Her magic comes from the forest.\"',
	},
	arcane_mage:{
		name: 				'arcane mage',
		type: 				'creature',
		subtypes: 			['human','mage'],
		color: 				['colorless'],
		theme: 				[],
		needs_theme: 		[],
		craft_theme: 		[],
		pick_chance: 		1,
		time: 				1,
		image: 				'cards/arcane_mage.jpg',
		image_position: 	'top',
		power: 				false,
		armor: 				0,
		health: 			5,
		abilities: 			{arcane_bolt: 2},
		hero_version: 			{
			theme: 				['subtype_mage','subtype_arcane'],
			not_theme: 			['empower_hero_ability','empower_ally_ability'],
			power: 				false,
			armor: 				0,
			health: 			40,
			abilities: 			{arcane_bolt: 2},
		},
		quote: '\"Cover the battlefield with magical energy.\"',
	},
	arcane_scout:{
		name: 				'arcane scout',
		type: 				'creature',
		subtypes: 			['human','mage','rogue'],
		color: 				['colorless'],
		theme: 				[],
		craft_theme: 		[],
		pick_chance: 		1,
		time: 				1,
		image: 				'cards/arcane_scout.jpg',
		image_position: 	'top',
		power: 				false,
		armor: 				0,
		health: 			4,
		abilities: 			{arcane_bolt: 1, run_away: 1, coward: 1},
		hero_version: 			{
			theme: 				['arcane_bolts_ability','damaging_hero','subtype_arcane'],
			not_theme: 			['empower_hero_ability'],
			power: 				false,
			armor: 				0,
			health: 			40,
			abilities: 			{arcane_bolt: 2, ally_runs_away: 1, evade: 2},
		},
		quote: '\"She controls the magical energy.\"',
	},
	arcane_staff:{
		name: 				'arcane staff',
		type: 				'artifact',
		subtypes: 			['gear','arcane'],
		color: 				['colorless'],
		theme: 				['subtype_mage'],
		craft_theme: 		[],
		pick_chance: 		1,
		time: 				1,
		image: 				'cards/arcane_staff.jpg',
		image_position: 	'top',
		power: 				false,
		armor: 				0,
		health: 			false,
		abilities: 			{arcane_bolt: 1},
		quote: '\"Used for walking... and shooting.\"',
		max_in_deck: 		2,
	},
	arcane_tower:{
		name: 				'arcane tower',
		type: 				'structure',
		subtypes: 			['tower','mage'],
		color: 				['colorless'],
		theme: 				[],
		needs_theme: 		[],
		craft_theme: 		[],
		pick_chance: 		1,
		time: 				1,
		image: 				'cards/arcane_tower.jpg',
		power: 				false,
		armor: 				0,
		health: 			8,
		abilities: 			{arcane_bolt: 2, fortify_self: 1},
		hero_version: 			{
			theme: 				['subtype_mage','damaging_hero','repairing_ability','fortifying_hero'],
			not_theme: 			['empower_hero_ability','empower_ally_ability'],
			power: 				false,
			armor: 				0,
			health: 			40,
			abilities: 			{arcane_bolt: 2, fortify_self: 1},
		},
		quote: '\"Do not go near it.\"',
	},
	archer:{
		name: 				'archer',
		type: 				'creature',
		subtypes: 			['human','archer'],
		color: 				['colorless'],
		theme: 				[],
		craft_theme: 		[],
		pick_chance: 		1,
		time: 				1,
		image: 				'cards/archer.jpg',
		image_position: 	'top',
		power: 				1,
		armor: 				0,
		health: 			5,
		abilities: 			{shoot: 1},
		hero_version: 			{
			theme: 				['projectile_ability'],
			power: 				2,
			armor: 				0,
			health: 			40,
			abilities: 			{shoot_unit: 1},
		},
		quote: '\"Shoot them from afar!\"',
	},
	archer_scout:{
		name: 				'archer scout',
		type: 				'creature',
		subtypes: 			['human','archer'],
		color: 				['colorless'],
		theme: 				[],
		needs_theme: 		['move_ally_to_hand_ability','subtype_archer','on_play_proc_ability'],
		craft_theme: 		[],
		pick_chance: 		1,
		time: 				1,
		image: 				'cards/archer_scout.jpg',
		image_position: 	'top',
		power: 				1,
		armor: 				0,
		health: 			5,
		abilities: 			{cursed_entry: 1, shoot: 1, coward: 1},
		hero_version: 			{
			theme: 				['subtype_archer','move_ally_to_hand_ability','ally_unit_card_played_proc_ability'],
			not_theme: 			['movement_ability','echo_ability','grant_hero_stealth_ability'],
			power: 				1,
			armor: 				0,
			health: 			40,
			abilities: 			{curse: 1, shoot_unit: 1, hide: 1},
		},
		quote: '\"Shoot and run!\"',
	},
	archer_tower:{
		name: 				'archer tower',
		type: 				'structure',
		subtypes: 			['tower','archer'],
		color: 				['colorless'],
		theme: 				[],
		craft_theme: 		[],
		pick_chance: 		1,
		time: 				1,
		image: 				'cards/archer_tower.jpg',
		image_position: 	'top',
		power: 				2,
		armor: 				0,
		health: 			8,
		abilities: 			{shoot: 1, fortify_self: 1},
		hero_version: 			{
			theme: 				['subtype_archer','repairing_ability','fortify_ability','fortifying_hero'],
			not_theme: 			['subtype_villager','subtype_warrior'],
			power: 				2,
			armor: 				0,
			health: 			40,
			abilities: 			{shoot_unit: 1, fortify_self: 1},
		},
		quote: '\"Shoot them from the parapets.\"',
	},
	archmage:{ 
		name: 				'archmage',
		type: 				'creature',
		subtypes: 			['human','mage'],
		color: 				['colorless'],
		theme: 				[],
		craft_theme: 		[],
		pick_chance: 		1,
		time: 				1,
		image: 				'cards/archmage.jpg',
		image_position: 	'top',
		power: 				false,
		armor: 				0,
		health: 			8,
		abilities: 			{arcane_bolt: 3, hasten_on_kill: 3},
		hero_version: 			{
			theme: 				['subtype_mage','damaging_hero','type_add_card_to_deck_ability'],
			not_theme: 			['empower_hero_ability','empower_ally_ability','subtype_animal','reclaim_ability','summon_artifact_ability','burn_ability','poison_ability'],
			power: 				false,
			armor: 				0,
			health: 			40,
			abilities: 			{arcane_bolt: 2, hasten_on_kill: 1},
		},
		quote: '\"Magic so powerful it can bend time.\"',
	},
	arctic_fox:{
		name: 				'arctic fox',
		type: 				'creature',
		subtypes: 			['animal','carnivore'],
		color: 				['colorless'],
		theme: 				[],
		craft_theme: 		[],
		pick_chance: 		1,
		time: 				1,
		image: 				'cards/arctic_fox.jpg',
		image_position: 	'top left',
		power: 				2,
		armor: 				0,
		health: 			2,
		abilities: 			{seek_enemy: 1, strike: 1, coward: 1, resist_fire: 1},
		hero_version: 			{
			theme: 				['movement_ability','subtype_carnivore','empower_hero_ability','evading_hero'],
			not_theme: 			['subtype_human','burn_ability','subtype_undead','subtype_fungus','charge_ability','type_structure'],
			power: 				1,
			armor: 				0,
			health: 			40,
			abilities: 			{strike_unit: 1, feast: 1, evade: 5, resist_fire: 1},
		},
		quote: '\"No chickens up there...\"',
	},
	ardent_warrior:{
		name: 				'ardent warrior',
		type: 				'creature',
		subtypes: 			['human','warrior'],
		color: 				['colorless'],
		theme: 				[],
		craft_theme: 		[],
		pick_chance: 		1,
		time: 				1,
		image: 				'cards/ardent_warrior.jpg',
		image_position: 	'top',
		power: 				3,
		armor: 				0,
		health: 			6,
		abilities: 			{strike: 1, flaming_kills: 2},
		hero_version: 			{
			theme: 				['kill_proc_ability','buff_hero_ability'],
			not_theme: 			['subtype_undead','destroy_ability'],
			power: 				2,
			armor: 				0,
			health: 			40,
			abilities: 			{strike_unit: 1, flaming_kills: 1},
		},
		quote: '\"Feel the burn!\"',
	},
	armaments:{
		name: 				'armaments',
		type: 				'spell',
		subtypes: 			['tactic'],
		color: 				['colorless'],
		theme: 				['subtype_warrior','aoe'],
		not_theme: 			['type_structure','on_play_proc_ability'],
		craft_theme: 		[],
		pick_chance: 		1,
		time: 				1,
		image: 				'cards/armaments.jpg',
		power: 				false,
		armor: 				0,
		health: 			false,
		abilities: 			{empower_all: 1, fortify_all: 1, righthand: 1, minimum_allies: 3},
		quote: '\"Ready for a fight!\"',
		max_in_deck: 		1,
	},
	armorer:{
		name: 				'armorer',
		type: 				'creature',
		subtypes: 			['human','villager'],
		color: 				['colorless'],
		theme: 				[],
		craft_theme: 		[],
		pick_chance: 		1,
		time: 				1,
		image: 				'cards/armorer.jpg',
		image_position: 	'top left',
		power: 				1,
		armor: 				0,
		health: 			5,
		abilities: 			{strike: 1, bring_armor: 1},
		hero_version: 			{
			theme: 				['fortify_ability','cleanse_ally_ability','fortifying_hero'],
			not_theme: 			['type_structure'],
			power: 				2,
			armor: 				0,
			health: 			40,
			abilities: 			{strike_unit: 1, fortify: 1},
		},
		quote: '\"There is nothing wrong with protecting yourself.\"',
	},
	armory:{
		name: 				'armory',
		type: 				'structure',
		subtypes: 			['wall'],
		color: 				['colorless'],
		theme: 				[],
		craft_theme: 		[],
		pick_chance: 		1,
		time: 				1,
		image: 				'cards/armory.jpg',
		power: 				false,
		armor: 				0,
		health: 			8,
		abilities: 			{empower_ally: 5, fortify_ally: 1},
		hero_version: 			{
			theme: 				['subtype_warrior','subtype_archer','fortifying_hero'],
			not_theme: 			['subtype_cleric','subtype_mage','subtype_rogue','subtype_undead','empower_hero_ability','damaging_hero','shoot_arrivals_ability','doom_ability','burn_ability','poison_ability','curse_ability','no_power_creature','type_structure'],
			power: 				false,
			armor: 				0,
			health: 			40,
			abilities: 			{empower_ally: 10, fortify_ally: 1},
		},
		quote: '\"Get your gear and move out!\"',
	},
	arsonist:{
		name: 				'arsonist',
		type: 				'creature',
		subtypes: 			['human','rogue'],
		color: 				['colorless'],
		theme: 				['stun_ability'],
		needs_theme: 		['stun_ability'],
		craft_theme: 		[],
		pick_chance: 		1,
		time: 				1,
		image: 				'cards/arsonist.jpg',
		image_position: 	'top',
		power: 				1,
		armor: 				0,
		health: 			5,
		abilities: 			{strike: 1, ignites: 1, burning_stuns: 1},
		hero_version: 			{
			theme: 				['stun_ability','burning_aura_ability','ignite_ability'],
			not_theme: 			['ally_hero_deals_damage_ability'],
			power: 				2,
			armor: 				0,
			health: 			40,
			abilities: 			{strike_unit: 1, ignites: 1, burning_stuns: 1},
		},
		quote: '\"When you see an opportunity, you light it.\"',
	},
	assassin:{
		name: 				'assassin',
		type: 				'creature',
		subtypes: 			['human','rogue'],
		color: 				['colorless'],
		theme: 				[],
		craft_theme: 		[],
		pick_chance: 		1,
		time: 				1,
		image: 				'cards/assassin.jpg',
		power: 				1,
		armor: 				0,
		health: 			1,
		abilities: 			{strike: 1, venom: 2, evade: 3, coward: 1},
		hero_version: 			{
			theme: 				['dealt_damage_proc_ability','grant_stealth_ability'],
			not_theme: 			['damaging_hero','subtype_animal','break_ability','subtype_automaton'],
			power: 				2,
			armor: 				0,
			health: 			40,
			abilities: 			{strike_unit: 1, venom: 1, evade: 3},
		},
		quote: '\"Strike at them and run away. Let the poison do the rest.\"',
	},
	assassins_quiver:{
		name: 				'assassin\'s quiver',
		type: 				'artifact',
		subtypes: 			['gear'],
		color: 				['colorless'],
		theme: 				['subtype_archer','enemy_played'],
		not_theme: 			[],
		craft_theme: 		[],
		pick_chance: 		1,
		time: 				1,
		image: 				'cards/assassins_quiver.jpg',
		power: 				false,
		armor: 				0,
		health: 			false,
		abilities: 			{shoot_arrivals: 5, cursed_touch: 1},
		quote: '\"They will not make it to the battlefield.\"',
		max_in_deck: 		1,
	},
	astrologer:{
		name: 				'astrologer',
		type: 				'creature',
		subtypes: 			['human','clerk'],
		color: 				['colorless'],
		theme: 				[],
		craft_theme: 		[],
		pick_chance: 		1,
		time: 				1,
		image: 				'cards/astrologer.jpg',
		image_position: 	'top',
		power: 				1,
		armor: 				0,
		health: 			5,
		abilities: 			{strike: 1, doom: 1, hasten: 1},
		hero_version: 			{
			theme: 				['subtype_clerk','doom_ability','type_add_card_to_deck_ability'],
			not_theme: 			['subtype_animal','evade_ability','summon_artifact_ability','subtype_rogue','subtype_witch','reclaim_ability','draw_cards_ability'],
			power: 				2,
			armor: 				0,
			health: 			40,
			abilities: 			{strike_unit: 1, doom: 1, hasten: 1},
		},
		quote: '\"Look for the skies to see what will come to be.\"',
	},
	attack_dog:{
		name: 				'attack dog',
		type: 				'creature',
		subtypes: 			['animal','carnivore'],
		color: 				['colorless'],
		theme: 				[],
		not_theme: 			[],
		craft_theme: 		[],
		pick_chance: 		1,
		time: 				1,
		image: 				'cards/attack_dog.jpg',
		image_position: 	'top',
		power: 				3,
		armor: 				0,
		health: 			2,
		abilities: 			{seek_enemy: 1, strike: 1, frenzy: 1},
		hero_version: 			{
			theme: 				['subtype_carnivore','kill_proc_ability'],
			not_theme: 			['burn_ability','subtype_undead','any_creature_death_proc_ability'],
			power: 				2,
			armor: 				0,
			health: 			40,
			abilities: 			{strike_unit: 1, frenzy: 1},
		},
		quote: '\"Kill and attack!\"',
	},
	baby_mammoth:{
		name: 				'baby mammoth',
		type: 				'creature',
		subtypes: 			['animal','trunked'],
		color: 				['colorless'],
		theme: 				[],
		craft_theme: 		[],
		pick_chance: 		1,
		time: 				1,
		image: 				'cards/baby_mammoth.jpg',
		image_position: 	'top right',
		power: 				1,
		armor: 				0,
		health: 			4,
		abilities: 			{empowered_by_enemies: 1, strike: 1, trample: 1},
		hero_version: 			{
			theme: 				['buff_hero_ability','subtype_trunked','charge_ability','kill_proc_ability'],
			not_theme: 			['subtype_human','subtype_undead','destroy_ability','poison_ability','burn_ability','doom_ability','subtype_fungus'],
			power: 				1,
			armor: 				0,
			health: 			40,
			abilities: 			{empowered_by_enemies: 1, strike_unit: 1, trample: 1},
		},
		quote: '\"Like its mommy and daddy, it fears large groups.\"',
	},
	bad_omen:{
		name: 				'bad omen',
		type: 				'spell',
		subtypes: 			['ritual'],
		color: 				['colorless'],
		theme: 				['subtype_cleric','aoe'],
		not_theme: 			[],
		craft_theme: 		[],
		pick_chance: 		1,
		time: 				1,
		image: 				'cards/bad_omen.jpg',
		power: 				false,
		armor: 				0,
		health: 			false,
		abilities: 			{doom_all: 5},
		quote: '\"You know what is coming.\"',
		max_in_deck: 1,
	},
	badger:{
		name: 				'badger',
		type: 				'creature',
		subtypes: 			['animal','carnivore'],
		color: 				['colorless'],
		theme: 				[],
		craft_theme: 		[],
		pick_chance: 		1,
		time: 				1,
		image: 				'cards/badger.jpg',
		image_position: 	'left',
		power: 				2,
		armor: 				0,
		health: 			4,
		abilities: 			{strike: 1, enrage: 4},
		hero_version: 			{
			theme: 				['heal_ally_ability','subtype_carnivore','enrage_ability'],
			not_theme: 			['subtype_wall','subtype_automaton','subtype_food','subtype_human'],
			power: 				2,
			armor: 				0,
			health: 			40,
			abilities: 			{strike_unit: 1, enrage_hv: 10},
		},
		quote: '\"Strong and very aggressive.\"',
	},
	baker:{
		name: 				'baker',
		type: 				'creature',
		subtypes: 			['human','villager'],
		color: 				['colorless'],
		theme: 				['subtype_food'],
		craft_theme: 		[],
		pick_chance: 		1,
		time: 				1,
		image: 				'cards/baker.jpg',
		image_position: 	'top',
		power: 				1,
		armor: 				0,
		health: 			5,
		abilities: 			{strike: 1, bolster_creature: 1, prepare_food: 1},
		hero_version: 			{
			theme: 				['subtype_villager','subtype_food'],
			not_theme: 			['burn_ability','poison_ability','type_add_card_to_deck_ability'],
			power: 				1,
			armor: 				0,
			health: 			40,
			abilities: 			{strike_unit: 1, bolster_creature: 1, prepare_food: 1},
		},
		quote: '\"A good meal is a great start of the day!\"',
	},
	bakery:{
		name: 				'bakery',
		type: 				'structure',
		subtypes: 			['workshop'],
		color: 				['colorless'],
		theme: 				['subtype_villager'],
		needs_theme: 		[],
		not_theme: 			['type_structure'],
		craft_theme: 		[],
		pick_chance: 		1,
		time: 				1,
		image: 				'cards/bakery.jpg',
		power: 				false,
		armor: 				0,
		health: 			5,
		abilities: 			{bolster_creature: 1},
		hero_version: 			{
			theme: 				['subtype_food','subtype_villager'],
			not_theme: 			['resurrect_ability','evade_ability','one_health_creature','fragile_ability','poison_ability','burn_ability','damaging_hero','empower_hero_ability'],
			power: 				false,
			armor: 				0,
			health: 			40,
			abilities: 			{bolster_creature: 2},
		},
		quote: '\"Who wants some bread?\"',
	},
	barber:{
		name: 				'barber',
		type: 				'creature',
		subtypes: 			['human','villager'],
		color: 				['colorless'],
		theme: 				[],
		craft_theme: 		[],
		pick_chance: 		1,
		time: 				1,
		image: 				'cards/barber.jpg',
		image_position: 	'top',
		power: 				2,
		armor: 				0,
		health: 			5,
		abilities: 			{strike: 1, cleanse: 1},
		hero_version: 			{
			theme: 				['subtype_villager'],
			power: 				2,
			armor: 				0,
			health: 			40,
			abilities: 			{strike_unit: 1, cleanse: 1},
		},
		quote: '\"I can fix you hair, pull your tooth, and even kick your ass!\"',
	},
	barrister:{
		name: 				'barrister',
		type: 				'creature',
		subtypes: 			['human','clerk'],
		color: 				['colorless'],
		theme: 				[],
		craft_theme: 		[],
		pick_chance: 		1,
		time: 				1,
		image: 				'cards/barrister.jpg',
		image_position: 	'top left',
		power: 				1,
		armor: 				0,
		health: 			5,
		abilities: 			{strike: 1, counter_spell: 1},
		hero_version: 			{
			theme: 				['subtype_ritual','subtype_clerk'],
			not_theme: 			['echo_ability'],
			power: 				1,
			armor: 				0,
			health: 			40,
			abilities: 			{strike_unit: 1, counter_spells: 6},
		},
		quote: '\"I object!\"',
	},
	battle_preparations:{
		name: 				'battle preparations',
		type: 				'spell',
		subtypes: 			['tactic'],
		color: 				['colorless'],
		theme: 				['subtype_warrior'],
		not_theme: 			[],
		craft_theme: 		[],
		pick_chance: 		1,
		time: 				1,
		image: 				'cards/battle_preparations.jpg',
		power: 				false,
		armor: 				0,
		health: 			false,
		abilities: 			{brace_ally: 3, righthand: 1},
		quote: '\"Get ready for a fight!\"',
		max_in_deck: 1,
	},
	battle_warder:{
		name: 				'battle warder',
		type: 				'creature',
		subtypes: 			['human','warrior'],
		color: 				['colorless'],
		theme: 				[],
		craft_theme: 		[],
		pick_chance: 		1,
		time: 				1,
		image: 				'cards/battle_warder.jpg',
		image_position: 	'top',
		power: 				3,
		armor: 				0,
		health: 			6,
		abilities: 			{strike: 1, counter_spell: 1},
		hero_version: 			{
			theme: 				['subtype_warrior','kill_proc_ability'],
			not_theme: 			['subtype_rogue','subtype_undead','guard_ability','fortify_ability','fragile_ability','subtype_gear','type_add_card_to_deck_ability','evade_ability','heal_hero_ability'],
			power: 				3,
			armor: 				0,
			health: 			40,
			abilities: 			{strike_unit: 1, counter_spells: 1},
		},
		quote: '\"Let\'s keep it a fair fight.\"',
	},
	bee:{
		name: 				'bee',
		type: 				'creature',
		subtypes: 			['animal','insect'],
		color: 				['colorless'],
		theme: 				[],
		needs_theme: 		[],
		not_theme: 			['sacrifice_ally_ability'],
		craft_theme: 		[],
		pick_chance: 		1,
		time: 				1,
		image: 				'cards/bee.jpg',
		power: 				1,
		armor: 				0,
		health: 			1,
		abilities: 			{strike: 1, venom: 1, flying: 5},
		hero_version: 			{
			theme: 				['subtype_insect','poison_ability','flying_ability','evading_hero'],
			not_theme: 			['type_structure','sacrifice_ally_ability','subtype_human','grant_stealth_ability','ally_hero_damaged_proc_ability','enemy_damaged_by_hero_proc_ability','subtype_undead','subtype_arcane'],
			power: 				2,
			armor: 				0,
			health: 			40,
			abilities: 			{strike_unit: 1, venom: 1, flying: 5},
		},
		quote: '\"I love honey!\"',
	},
	bee_hive:{
		name: 				'bee hive',
		type: 				'structure',
		subtypes: 			['wall'],
		color: 				['colorless'],
		theme: 				['subtype_insect','ally_creature_death_proc_ability'],
		not_theme: 			[],
		needs_theme: 		['subtype_insect','ally_creature_death_proc_ability'],
		craft_theme: 		[],
		pick_chance: 		1,
		time: 				1,
		image: 				'cards/bee_hive.jpg',
		power: 				false,
		armor: 				0,
		health: 			5,
		abilities: 			{summon_bee: 5, trap: 5},
		hero_version: 			{
			theme: 				['subtype_insect', 'repairing_ability','ally_creature_death_proc_ability'],
			not_theme: 			['empower_hero_ability','damaging_hero'],
			power: 				false,
			armor: 				0,
			health: 			40,
			abilities: 			{summon_bee: 2, trap: 5},
		},
		quote: '\"I love honey, but it\'s so sticky!\"',
	},
	beer:{
		name: 				'beer',
		type: 				'artifact',
		subtypes: 			['food','potion'],
		color: 				['colorless'],
		theme: 				[],
		not_theme: 			[],
		craft_theme: 		[],
		pick_chance: 		1,
		time: 				1,
		image: 				'cards/beer.jpg',
		power: 				false,
		armor: 				0,
		health: 			false,
		abilities: 			{encourage_creature: 2, limited_uses: 3},
		quote: '\"Liquid courage.\"',
	},
	beggar:{
		name: 				'beggar',
		type: 				'creature',
		subtypes: 			['human','villager'],
		color: 				['colorless'],
		theme: 				[],
		craft_theme: 		[],
		pick_chance: 		1,
		time: 				1,
		image: 				'cards/beggar.jpg',
		power: 				1,
		armor: 				0,
		health: 			5,
		abilities: 			{strike: 1, trap: 2},
		hero_version: 			{
			theme: 				['stun_ability','run_away_ability','heal_hero_ability'],
			not_theme: 			['subtype_animal'],
			power: 				2,
			armor: 				0,
			health: 			40,
			abilities: 			{strike_unit: 1, trap: 2},
		},
		quote: '\"You cannot just leave! Let me tell you my story first.\"',
	},
	black_fungus:{
		name: 				'black fungus',
		type: 				'creature',
		subtypes: 			['fungus'],
		color: 				['colorless'],
		theme: 				[],
		craft_theme: 		[],
		pick_chance: 		1,
		time: 				1,
		image: 				'cards/black_fungus.jpg',
		image_position: 	'top right',
		power: 				2,
		armor: 				0,
		health: 			6,
		abilities: 			{strike: 1, spawn_sporeling: 2, dooming_deaths: 1},
		hero_version: 			{
			theme: 				['ally_unit_card_played_proc_ability','ally_creature_death_proc_ability','subtype_fungus','sacrifice_ally_ability','doom_ability'],
			not_theme: 			['stun_ability','subtype_trinket','subtype_undead','subtype_animal','curse_ability','poison_ability','empower_ally_ability','projectile_ability','fear_ability','cleanse_ally_ability','fortify_ability','subtype_insect'],
			power: 				2,
			armor: 				0,
			health: 			40,
			abilities: 			{strike_unit: 1, spawn_sporeling: 2, dooming_deaths: 1},
		},
		quote: '\"Once it spreads too far, it will destroy anything.\"',
	},
	blacksmith:{
		name: 				'blacksmith',
		type: 				'creature',
		subtypes: 			['human','villager'],
		color: 				['colorless'],
		theme: 				[],
		craft_theme: 		[],
		pick_chance: 		1,
		time: 				1,
		image: 				'cards/blacksmith.jpg',
		image_position: 	'top',
		power: 				2,
		armor: 				0,
		health: 			5,
		abilities: 			{strike: 1, fortify: 1, empower_creature: 2},
		hero_version: 			{
			theme: 				['cleanse_ally_ability','active_healing_ability','fortifying_hero'],
			not_theme: 			['type_structure'],
			power: 				1,
			armor: 				0,
			health: 			40,
			abilities: 			{strike_unit: 1, fortify: 1, empower_creature: 4},
		},
		quote: '\"He can forge weapons and armour.\"',
	},
	bladesmith:{
		name: 				'bladesmith',
		type: 				'creature',
		subtypes: 			['human','villager'],
		color: 				['colorless'],
		theme: 				[],
		craft_theme: 		[],
		pick_chance: 		1,
		time: 				1,
		image: 				'cards/bladesmith.jpg',
		image_position: 	'top right',
		power: 				1,
		armor: 				0,
		health: 			5,
		abilities: 			{strike: 1, empower_creature: 5},
		hero_version: 			{
			theme: 				['cleanse_ally_ability','active_healing_ability','fortify_self_ability'],
			not_theme: 			['type_structure'],
			power: 				2,
			armor: 				0,
			health: 			40,
			abilities: 			{strike_unit: 1, empower_creature: 5},
		},
		quote: '\"You know what you need? A good blade.\"',
	},
	blaze:{
		name: 				'blaze',
		type: 				'spell',
		subtypes: 			['ritual'],
		color: 				['colorless'],
		theme: 				['aoe'],
		not_theme: 			[],
		craft_theme: 		[],
		pick_chance: 		1,
		time: 				1,
		image: 				'cards/blaze.jpg',
		power: 				false,
		armor: 				0,
		health: 			false,
		abilities: 			{burn_all: 1, echo: 1},
		quote: '\"Enjoy the fire!\"',
	},
	blaze_giant:{
		name: 				'blaze giant',
		type: 				'creature',
		subtypes: 			['giant'],
		color: 				['colorless'],
		theme: 				[],
		craft_theme: 		[],
		pick_chance: 		1,
		time: 				1,
		image: 				'cards/blaze_giant.jpg',
		image_position: 	'top',
		power: 				3,
		armor: 				0,
		health: 			10,
		abilities: 			{burning_entry: 2, empowering_fire: 1, strike: 1, trample: 1},
		hero_version: 			{
			theme: 				['burn_ability'],
			not_theme: 			['cleanse_ally_ability','dealt_damage_proc_ability'],
			power: 				2,
			armor: 				0,
			health: 			40,
			abilities: 			{empowering_fire: 1, strike_unit: 1, burn_arrivals: 1},
		},
		quote: '\"He leaves a trail of fire.\"',
	},
	bloody_altar:{
		name: 				'bloody altar',
		type: 				'artifact',
		subtypes: 			['furniture'],
		color: 				['colorless'],
		theme: 				[],
		needs_theme: 		['sacrifice_ally_ability'],
		not_theme: 			['resurrect_ability','evade_ability','flying_ability','type_structure','subtype_insect'],
		craft_theme: 		[],
		pick_chance: 		1,
		time: 				1,
		image: 				'cards/bloody_altar.jpg',
		power: 				false,
		armor: 				0,
		health: 			false,
		abilities: 			{reap_ally: 1, bolstering_deaths: 1},
		quote: '\"Keep the bodies coming!\"',
		max_in_deck: 		1,
	},
	blossom:{
		name: 				'blossom',
		type: 				'spell',
		subtypes: 			['plant'],
		color: 				['colorless'],
		theme: 				[],
		not_theme: 			['type_structure'],
		craft_theme: 		[],
		pick_chance: 		1,
		time: 				1,
		image: 				'cards/blossom.jpg',
		power: 				false,
		armor: 				0,
		health: 			false,
		abilities: 			{cleanse: 1, regenerate_ally: 1, echo: 1},
		quote: '\"So pretty!\"',
		max_in_deck: 		1,
	},
	bomb:{
		name: 				'bomb',
		type: 				'structure',
		subtypes: 			['bomb'],
		color: 				['colorless'],
		theme: 				[],
		craft_theme: 		[],
		pick_chance: 		0,
		time: 				1,
		image: 				'cards/bomb.jpg',
		power: 				false,
		armor: 				0,
		health: 			1,
		abilities: 			{explode: 1, demolish: 1},
		quote: '\"Get ready for a bang!\"',
	},
	bombardier:{ 
		name: 				'bombardier',
		type: 				'creature',
		subtypes: 			['human','warrior'],
		color: 				['colorless'],
		theme: 				['aoe','structure_death_proc_ability','demolish_ability','explode_ability'],
		craft_theme: 		[],
		pick_chance: 		1,
		time: 				1,
		image: 				'cards/bombardier.jpg',
		image_position: 	'top',
		power: 				2,
		armor: 				0,
		health: 			6,
		abilities: 			{strike: 1, explode: 3},
		hero_version: 			{
			theme: 				['subtype_warrior','structure_death_proc_ability'],
			not_theme: 			['subtype_rogue','subtype_cleric','subtype_undead','receive_damage_proc_ability','empower_hero_ability','fragile_ability','subtype_tactic'],
			power: 				2,
			armor: 				0,
			health: 			40,
			abilities: 			{strike_unit: 1, lay_bomb: 2},
		},
		quote: '\"We will take their walls down!\"',
	},
	bombbot:{
		name: 				'bombbot',
		type: 				'structure',
		subtypes: 			['automaton','bomb'],
		color: 				['colorless'],
		theme: 				['structure_death_proc_ability','aoe'],
		not_theme: 			['on_play_proc_ability','own_death_proc_ability'],
		needs_theme: 		[],
		craft_theme: 		[],
		pick_chance: 		1,
		time: 				1,
		image: 				'cards/bombbot.jpg',
		power: 				1,
		armor: 				0,
		health: 			1,
		abilities: 			{strike: 1, guard: 1, explode: 3},
		hero_version: 			{
			theme: 				['subtype_automaton','explode_ability','repairing_ability','own_death_proc_ability','resurrect_ability'],
			not_theme: 			['subtype_plant','doom_ability','subtype_animal','sacrifice_ally_ability','damaging_hero','summon_artifact_ability','evade_ability','active_healing_ability','fragile_ability'],
			power: 				1,
			armor: 				0,
			health: 			40,
			abilities: 			{strike_unit: 1, grant_explode: 1},
		},
		quote: '\"Lucia wanted to make u cute little pet. Little did she know what they would be used for.\"',
	},
	bottle_of_poison:{
		name: 				'bottle of poison',
		type: 				'artifact',
		subtypes: 			['trinket'],
		color: 				['colorless'],
		theme: 				[],
		not_theme: 			[],
		craft_theme: 		[],
		pick_chance: 		1,
		time: 				1,
		image: 				'cards/bottle_of_poison.jpg',
		image_position: 	'top',
		power: 				false,
		armor: 				0,
		health: 			false,
		abilities: 			{poison: 1},
		quote: '\"Careful not to spill that.\"',
	},
	brain_drain:{
		name: 				'brain drain',
		type: 				'spell',
		subtypes: 			['ritual'],
		color: 				['colorless'],
		theme: 				['aoe','subtype_witch','slow_ability'],
		craft_theme: 		[],
		pick_chance: 		1,
		time: 				1,
		image: 				'cards/brain_drain.jpg',
		power: 				false,
		armor: 				0,
		health: 			false,
		abilities: 			{discard_enemy_down: 6, painful_discards: 1},
		quote: '\"My head hurts.\"',
		max_in_deck: 		1,
	},
	bramble:{
		name: 				'bramble',
		type: 				'structure',
		subtypes: 			['plant'],
		color: 				['colorless'],
		theme: 				['structure_death_proc_ability'],
		not_theme: 			[],
		needs_theme: 		[],
		craft_theme: 		[],
		pick_chance: 		1,
		time: 				1,
		image: 				'cards/bramble.jpg',
		power: 				false,
		armor: 				0,
		health: 			1,
		abilities: 			{summon_bramble: 5, thorns: 1},
		hero_version: 			{
			theme: 				['structure_death_proc_ability','subtype_plant'],
			not_theme: 			['empower_hero_ability'],
			power: 				false,
			armor: 				0,
			health: 			40,
			abilities: 			{summon_bramble: 5, thorns: 1},
		},
		quote: '\"Prickly, and spreads fast.\"',
	},
	bread:{
		name: 				'bread',
		type: 				'artifact',
		subtypes: 			['food'],
		color: 				['colorless'],
		theme: 				[],
		not_theme: 			[],
		craft_theme: 		[],
		pick_chance: 		1,
		time: 				1,
		image: 				'cards/bread.jpg',
		power: 				false,
		armor: 				0,
		health: 			false,
		abilities: 			{bolster_creature: 1, limited_uses: 3},
		quote: '\"Nutritious, but a bit stale.\"',
	},
	breaking_ray:{
		name: 				'breaking ray',
		type: 				'spell',
		subtypes: 			['arcane'],
		color: 				['colorless'],
		theme: 				['subtype_rogue','artifact_death_proc_ability'],
		craft_theme: 		[],
		pick_chance: 		1,
		time: 				1,
		image: 				'cards/breaking_ray.jpg',
		power: 				false,
		armor: 				0,
		health: 			false,
		abilities: 			{break: 1},
		quote: '\"There was a bright light... Then it was broken.\"',
		max_in_deck: 	1,
	},
	brew_potion:{ 
		name: 				'brew potion',
		type: 				'spell',
		subtypes: 			['ritual'],
		color: 				['colorless'],
		theme: 				['fragile_ability','subtype_potion'],
		craft_theme: 		[],
		needs_theme: 		['add_artifact_card_to_deck_ability','fragile_ability','type_add_card_to_deck_ability','subtype_potion','summon_artifact_ability'],
		pick_chance: 		1,
		time: 				1,
		image: 				'cards/brew_potion.jpg',
		power: 				false,
		armor: 				0,
		health: 			false,
		abilities: 			{brew_potion: 10, echo: 1},
		quote: '\"Now add the eye of newt.\"',
		max_in_deck: 		1,
	},
	brewer:{
		name: 				'brewer',
		type: 				'creature',
		subtypes: 			['human','villager'],
		color: 				['colorless'],
		theme: 				[],
		craft_theme: 		[],
		pick_chance: 		1,
		time: 				1,
		image: 				'cards/brewer.jpg',
		image_position: 	'top',
		power: 				1,
		armor: 				0,
		health: 			5,
		abilities: 			{strike: 1, encourage_creature: 2},
		hero_version: 			{
			theme: 				['subtype_villager'],
			power: 				2,
			armor: 				0,
			health: 			40,
			abilities: 			{strike_unit: 1, encourage_creature: 1},
		},
		quote: '\"Here, have a drink!\"',
	},
	brown_bear:{
		name: 				'brown bear',
		type: 				'creature',
		subtypes: 			['animal','carnivore'],
		color: 				['colorless'],
		theme: 				[],
		not_theme: 			[],
		craft_theme: 		[],
		pick_chance: 		1,
		time: 				1,
		image: 				'cards/brown_bear.jpg',
		power: 				3,
		armor: 				0,
		health: 			6,
		abilities: 			{strike: 1, adrenaline: 8},
		hero_version: 			{
			theme: 				['empower_hero_ability','subtype_carnivore','kill_proc_ability'],
			not_theme: 			['burn_ability','subtype_mage','subtype_undead','subtype_human'],
			power: 				3,
			armor: 				0,
			health: 			40,
			abilities: 			{strike_unit: 1, adrenaline_hv: 1},
		},
		quote: '\"Do not mess with that.\"',
	},
	bug_swarm:{
		name: 				'bug swarm',
		type: 				'spell',
		subtypes: 			['ritual'],
		color: 				['colorless'],
		theme: 				['aoe','type_creature','subtype_insect'],
		not_theme: 			['sacrifice_ally_ability','grave_power','on_play_proc_ability'],
		craft_theme: 		[],
		pick_chance: 		1,
		time: 				1,
		image: 				'cards/bug_swarm.jpg',
		power: 				false,
		armor: 				0,
		health: 			false,
		abilities: 			{bring_insect: 5, no_allies: 1},
		quote: '\"What is that buzzing sound?\"',
	},
	bull:{
		name: 				'bull',
		type: 				'creature',
		subtypes: 			['animal','hoofed'],
		color: 				['colorless'],
		theme: 				[],
		craft_theme: 		[],
		pick_chance: 		1,
		time: 				1,
		image: 				'cards/bull.jpg',
		power: 				2,
		armor: 				0,
		health: 			6,
		abilities: 			{charge: 1, strike: 1, empowering_deaths: 4},
		hero_version: 			{
			theme: 				['subtype_hoofed','run_away_ability','heal_hero_ability','ally_hero_damaged_proc_ability'],
			not_theme: 			['subtype_human','fragile_ability'],
			power: 				2,
			armor: 				0,
			health: 			40,
			abilities: 			{strike_unit: 1, enrage_hv: 10},
		},
		quote: '\"Put away your handkerchief!\"',
	},
	bunny:{
		name: 				'bunny',
		type: 				'creature',
		subtypes: 			['animal','hare'],
		color: 				['colorless'],
		theme: 				[],
		craft_theme: 		[],
		pick_chance: 		1,
		time: 				1,
		image: 				'cards/bunny.jpg',
		power: 				1,
		armor: 				0,
		health: 			1,
		abilities: 			{strike: 1, stealth: 1, run_away: 1, coward: 1},
		hero_version: 			{
			theme: 				['evade_ability','subtype_hare','active_healing_ability'],
			not_theme: 			['grant_hero_stealth_ability','burn_ability','subtype_rogue','subtype_automaton','subtype_food'],
			power: 				1,
			armor: 				0,
			health: 			40,
			abilities: 			{strike_unit: 1, hide: 1, ally_runs_away: 2},
		},
		quote: '\"Cute but very hard to find.\"',
	},
	burning_gravestone:{
		name: 				'burning gravestone',
		type: 				'artifact',
		subtypes: 			['trinket'],
		color: 				['colorless'],
		theme: 				[],
		needs_theme: 		['ally_creature_death_proc_ability'],
		not_theme: 			['type_structure'],
		craft_theme: 		[],
		pick_chance: 		1,
		time: 				1,
		image: 				'cards/burning_gravestone.jpg',
		power: 				false,
		armor: 				0,
		health: 			false,
		abilities: 			{burning_deaths: 1},
		quote: '\"It burns your soul.\"',
		max_in_deck: 		2,
	},
	burning_robes:{
		name: 				'burning robes',
		type: 				'artifact',
		subtypes: 			['gear'],
		color: 				['colorless'],
		theme: 				[],
		needs_theme: 		['burn_ability','ally_hero_damaged_proc_ability'],
		not_theme: 			[],
		craft_theme: 		[],
		pick_chance: 		1,
		time: 				1,
		image: 				'cards/burning_robes.jpg',
		image_position: 	'top',
		power: 				false,
		armor: 				0,
		health: 			false,
		abilities: 			{burning_hero: 1},
		quote: '\"Hot for you. Hot for them.\"',
	},
	burning_skeleton:{
		name: 				'burning skeleton',
		type: 				'creature',
		subtypes: 			['undead'],
		color: 				['colorless'],
		theme: 				['resurrect_ability'],
		needs_theme: 		['burn_ability','ally_creature_death_proc_ability','resurrect_ability'],
		not_theme: 			['sacrifice_ally_ability'],
		craft_theme: 		[],
		pick_chance: 		1,
		time: 				1,
		image: 				'cards/burning_skeleton.jpg',
		image_position: 	'top',
		power: 				1,
		armor: 				0,
		health: 			1,
		abilities: 			{strike: 1, ignites: 1, gain_resurrect_charge: 1, undead: 1},
		hero_version: 			{
			theme: 				['resurrect_ability','ignite_ability','ally_creature_death_proc_ability'],
			not_theme: 			['type_structure','evade_ability','movement_ability'],
			power: 				2,
			armor: 				0,
			health: 			40,
			abilities: 			{strike_unit: 1, ignites: 1, gain_resurrect_charge: 1, undead: 1},
		},
		quote: '\"Did you hear that story of that guy that jumped into the volcano?\"',
	},
	butcher:{
		name: 				'butcher',
		type: 				'creature',
		subtypes: 			['human','villager'],
		color: 				['colorless'],
		theme: 				['subtype_animal','subtype_carnivore'],
		needs_theme: 		[],
		not_theme: 			['subtype_villager'],
		craft_theme: 		[],
		pick_chance: 		1,
		time: 				1,
		image: 				'cards/butcher.jpg',
		image_position: 	'top left',
		power: 				2,
		armor: 				0,
		health: 			5,
		abilities: 			{strike: 1, butcher_animals: 2},
		hero_version: 			{
			theme: 				['subtype_animal','sacrifice_ally_ability','own_death_proc_ability'],
			not_theme: 			['resurrect_ability','subtype_human','evade_ability','one_health_creature','fragile_ability','poison_ability','burn_ability'],
			power: 				1,
			armor: 				0,
			health: 			40,
			abilities: 			{strike_unit: 1, butcher_animals: 2},
		},
		quote: '\"You had better fight with a full belly!\"',
	},
	cabin_boy:{
		name: 				'cabin boy',
		type: 				'creature',
		subtypes: 			['human','rogue'],
		color: 				['colorless'],
		theme: 				[],
		craft_theme: 		[],
		pick_chance: 		1,
		time: 				1,
		image: 				'cards/cabin_boy.jpg',
		image_position: 	'top',
		power: 				1,
		armor: 				0,
		health: 			4,
		abilities: 			{run_away: 1, strike: 1, plunder: 2, scavenge: 2},
		hero_version: 			{
			theme: 				['subtype_rogue','plunder_ability','summon_artifact_ability','summon_structure_ability','evading_hero'],
			not_theme: 			['subtype_mage','subtype_warrior','subtype_witch','subtype_food','fragile_ability'],
			power: 				1,
			armor: 				0,
			health: 			40,
			abilities: 			{strike_unit: 1, plunder: 2, scavenge_hv: 1, evade: 5},
		},
		quote: '\"Time to learn how to get the booty!\"',
	},
	caged_fire:{
		name: 				'caged fire',
		type: 				'artifact',
		subtypes: 			['trinket'],
		color: 				['colorless'],
		theme: 				['stun_ability'],
		needs_theme: 		['stun_ability'],
		not_theme: 			[],
		craft_theme: 		[],
		pick_chance: 		1,
		time: 				1,
		image: 				'cards/caged_fire.jpg',
		power: 				false,
		armor: 				0,
		health: 			false,
		abilities: 			{burning_stuns: 1},
		quote: '\"Take some time to enjoy the fire.\"',
		max_in_deck: 		3,
	},
	carnivorous_plant:{
		name: 				'carnivorous plant',
		type: 				'structure',
		subtypes: 			['plant','carnivore','wall'],
		color: 				['colorless'],
		theme: 				[],
		not_theme: 			[],
		needs_theme: 		[],
		craft_theme: 		[],
		pick_chance: 		1,
		time: 				1,
		image: 				'cards/carnivorous_plant.jpg',
		image_position: 	'top',
		power: 				false,
		armor: 				0,
		health: 			6,
		abilities: 			{thorns: 2, feast: 2},
		hero_version: 			{
			theme: 				['subtype_plant','damaging_hero','kill_proc_ability'],
			not_theme: 			['empower_hero_ability','burn_ability','doom_ability','poison_ability','empower_hero_ability','empower_ally_ability','fortify_ability','grant_stealth_ability','subtype_undead'],
			power: 				false,
			armor: 				0,
			health: 			40,
			abilities: 			{thorns: 2, feast: 1},
		},
		quote: '\"It will swallow you hole.\"',
	},
	carpenter:{
		name: 				'carpenter',
		type: 				'creature',
		subtypes: 			['human','villager'],
		color: 				['colorless'],
		theme: 				['type_structure'],
		needs_theme: 		['repairing_ability'],
		not_theme: 			['subtype_plant'],
		craft_theme: 		[],
		pick_chance: 		1,
		time: 				1,
		image: 				'cards/carpenter.jpg',
		power: 				1,
		armor: 				0,
		health: 			5,
		abilities: 			{strike: 1, repair: 1},
		hero_version: 			{
			theme: 				['type_structure','repairing_ability'],
			not_theme: 			['subtype_plant','subtype_fungus','curse_ability','subtype_human'],
			power: 				2,
			armor: 				0,
			health: 			40,
			abilities: 			{strike_unit: 1, repair: 1},
		},
		quote: '\"I am sure we can fix that.\"',
	},
	cavalry:{
		name: 				'cavalry',
		type: 				'creature',
		subtypes: 			['animal','hoofed','human','warrior'],
		color: 				['colorless'],
		theme: 				[],
		craft_theme: 		[],
		pick_chance: 		1,
		time: 				1,
		image: 				'cards/cavalry.jpg',
		image_position: 	'top',
		power: 				3,
		armor: 				0,
		health: 			6,
		abilities: 			{charge: 1, strike: 1},
		hero_version: 			{
			theme: 				['run_away_ability','subtype_hoofed','kill_proc_ability'],
			not_theme: 			['projectile_ability','burn_ability','subtype_rogue','subtype_undead'],
			power: 				2,
			armor: 				0,
			health: 			40,
			abilities: 			{strike_unit: 1, ally_charges: 1},
		},
		quote: '\"Time to send in the cavalry!\"',
	},
	cauldron:{
		name: 				'cauldron',
		type: 				'artifact',
		subtypes: 			['tool'],
		color: 				['colorless'],
		theme: 				['subtype_potion'],
		needs_theme: 		[],
		not_theme: 			[],
		craft_theme: 		[],
		pick_chance: 		1,
		time: 				1,
		image: 				'cards/cauldron.jpg',
		power: 				false,
		armor: 				0,
		health: 			false,
		abilities: 			{brew_potion: 3, limited_uses: 3},
		quote: '\"Do we need an eye of newt?\"',
		max_in_deck: 		1,
	},
	cerberus:{
		name: 				'cerberus',
		type: 				'creature',
		subtypes: 			['animal','carnivore'],
		color: 				['colorless'],
		theme: 				[],
		craft_theme: 		[],
		pick_chance: 		1,
		time: 				1,
		image: 				'cards/cerberus.jpg',
		image_position: 	'right',
		power: 				2,
		armor: 				0,
		health: 			7,
		abilities: 			{strike: 3, ignites: 1, guard: 1},
		hero_version: 			{
			theme: 				['burn_ability','kill_proc_ability','empower_hero_ability'],
			not_theme: 			['subtype_human','subtype_undead','destroy_ability','poison_ability','doom_ability','no_power_creature','fear_ability','type_add_card_to_deck_ability','one_health_creature','cleanse_ally_ability','ally_hero_damaged_proc_ability'],
			power: 				1,
			armor: 				0,
			health: 			40,
			abilities: 			{strike: 2, ignites: 1},
		},
		quote: '\"It defends the underworld.\"',
	},
	cheerleader:{
		name: 				'cheerleader',
		type: 				'creature',
		subtypes: 			['human','villager'],
		color: 				['colorless'],
		theme: 				['damaging_hero','ally_hero_kill_proc_ability','kill_proc_ability'],
		needs_theme: 		['ally_hero_kill_proc_ability','buff_hero_ability','empower_hero','damaging_hero','kill_proc_ability'],
		craft_theme: 		[],
		pick_chance: 		1,
		time: 				1,
		image: 				'cards/cheerleader.jpg',
		image_position: 	'top',
		power: 				false,
		armor: 				0,
		health: 			5,
		abilities: 			{empower_hero: 1, adrenal_kills: 1},
		hero_version: 			{
			theme: 				['active_healing_ability','cleanse_ally_ability','heal_hero_ability','kill_proc_ability'],
			not_theme: 			['subtype_mage','arcane_bolts_ability','empower_hero','damaging_hero','type_structure','type_artifact','retreat_ability','subtype_undead'],
			power: 				false,
			armor: 				0,
			health: 			40,
			abilities: 			{encourage_creature: 2, adrenal_kills: 2},
		},
		quote: '\"You can do it!\"',
	},
	cheese:{
		name: 				'cheese',
		type: 				'artifact',
		subtypes: 			['food'],
		color: 				['colorless'],
		theme: 				[],
		not_theme: 			[],
		craft_theme: 		[],
		pick_chance: 		1,
		time: 				1,
		image: 				'cards/cheese.jpg',
		power: 				false,
		armor: 				0,
		health: 			false,
		abilities: 			{heal: 1, bolster: 1, limited_uses: 3},
		quote: '\"Tasty, nutritious and lasts a long time.\"',
	},
	cheetah:{
		name: 				'cheetah',
		type: 				'creature',
		subtypes: 			['animal','carnivore'],
		color: 				['colorless'],
		theme: 				[],
		craft_theme: 		[],
		pick_chance: 		1,
		time: 				1,
		image: 				'cards/cheetah.jpg',
		image_position: 	'top right',
		power: 				3,
		armor: 				0,
		health: 			3,
		abilities: 			{seek_enemy: 1, strike: 1, retreat_on_kill: 1},
		hero_version: 			{
			theme: 				['movement_ability','subtype_carnivore','empower_hero_ability'],
			not_theme: 			['subtype_human','burn_ability','subtype_undead','subtype_fungus','run_away_ability','type_structure'],
			power: 				2,
			armor: 				0,
			health: 			40,
			abilities: 			{strike_unit: 1, feast: 1, evade: 3},
		},
		quote: '\"Look at it run!\"',
	},
	chef:{
		name: 				'chef',
		type: 				'creature',
		subtypes: 			['human','villager'],
		color: 				['colorless'],
		theme: 				['subtype_food'],
		needs_theme: 		[],
		craft_theme: 		[],
		pick_chance: 		1,
		time: 				1,
		image: 				'cards/chef.jpg',
		image_position: 	'top',
		power: 				1,
		armor: 				0,
		health: 			5,
		abilities: 			{strike: 1, prepare_food: 5},
		hero_version: 			{
			theme: 				['subtype_villager'],
			not_theme: 			['projectile_ability','burn_ability'],
			power: 				1,
			armor: 				0,
			health: 			40,
			abilities: 			{strike_unit: 1, prepare_food: 2, activate_food: 10},
		},
		quote: '\"We have to feed the masses.\"',
	},
	circle_of_life:{
		name: 				'circle of life',
		type: 				'spell',
		subtypes: 			['ritual'],
		color: 				['colorless'],
		theme: 				['type_creature'],
		not_theme: 			['echo_ability'],
		needs_theme: 		[],
		craft_theme: 		[],
		pick_chance: 		1,
		time: 				1,
		image: 				'cards/circle_of_life.jpg',
		power: 				false,
		armor: 				0,
		health: 			false,
		abilities: 			{reclaim_creature: 1, draw_creature: 1, echo: 1},
		quote: '\"It is the way it has always been.\"',
		max_in_deck: 		1,
	},
	companion_golem:{
		name: 				'companion golem',
		type: 				'structure',
		subtypes: 			['automaton'],
		color: 				['colorless'],
		theme: 				[],
		craft_theme: 		[],
		pick_chance: 		1,
		time: 				1,
		image: 				'cards/companion_golem.jpg',
		power: 				1,
		armor: 				0,
		health: 			4,
		abilities: 			{strike: 1, guard: 1},
		hero_version: 			{
			theme: 				['subtype_automaton','repairing_ability','receive_damage_proc_ability'],
			not_theme: 			['fear_ability','active_healing_ability','subtype_animal','fragile_ability','curse_ability','stun_ability','subtype_plant'],
			power: 				3,
			armor: 				0,
			health: 			40,
			abilities: 			{strike_unit: 1, ally_guards: 1},
		},
		quote: '\"The loss of most men during the Great War necessitated the building of those golems.\"<br/><br/>Credit: Pyrothecat',
	},
	conscription:{
		name: 				'conscription',
		type: 				'spell',
		subtypes: 			['tactic'],
		color: 				['colorless'],
		theme: 				['aoe','type_creature'],
		craft_theme: 		[],
		pick_chance: 		1,
		time: 				1,
		image: 				'cards/conscription.jpg',
		image_position: 	'top',
		power: 				false,
		armor: 				0,
		health: 			false,
		abilities: 			{summon_human: 10, hasten_all_on_act: 1},
		quote: '\"We need more troops. Anyone will do!\"',
	},
	conservator:{
		name: 				'conservator',
		type: 				'creature',
		subtypes: 			['human','clerk'],
		color: 				['colorless'],
		theme: 				['fragile_ability','add_artifact_card_to_deck_ability','reclaim_ability','reclaim_artifact_ability'],
		needs_theme: 		['fragile_ability','add_artifact_card_to_deck_ability','reclaim_artifact_ability'],
		not_theme: 			['subtype_food','subtype_potion'],
		craft_theme: 		[],
		pick_chance: 		1,
		time: 				1,
		image: 				'cards/conservator.jpg',
		image_position: 	'top',
		power: 				1,
		armor: 				0,
		health: 			5,
		abilities: 			{strike: 1, redraw_fragile_artifacts: 5},
		hero_version: 			{
			theme: 				['artifact_death_proc_ability','add_artifact_card_to_deck_ability','fragile_ability'],
			not_theme: 			['limited_uses_ability','subtype_food','subtype_potion','counter_spell_ability'],
			power: 				1,
			armor: 				0,
			health: 			40,
			abilities: 			{strike_unit: 1, redraw_fragile_artifacts: 10},
		},
		quote: '\"See? Just dust it off and you can use it again!\"',
	},
	corpse_bug:{
		name: 				'corpse bug',
		type: 				'creature',
		subtypes: 			['animal','insect'],
		color: 				['colorless'],
		theme: 				[],
		needs_theme: 		[],
		not_theme: 			['sacrifice_ally_ability'],
		craft_theme: 		[],
		pick_chance: 		1,
		time: 				1,
		image: 				'cards/corpse_bug.jpg',
		power: 				1,
		armor: 				0,
		health: 			1,
		abilities: 			{empowering_deaths: 10, strike: 1},
		hero_version: 			{
			theme: 				['subtype_insect','summon_creature_ability'],
			not_theme: 			['subtype_villager','subtype_witch','subtype_warrior','grant_stealth_ability','retreat_ability','ally_hero_damaged_proc_ability','enemy_damaged_by_hero_proc_ability','subtype_undead'],
			power: 				1,
			armor: 				0,
			health: 			40,
			abilities: 			{empowering_deaths_hv: 2, strike_unit: 1},
		},
		quote: '\"It might be small, but it feasts on the dead.\"',
	},
	corpse_beach:{
		name: 				'corpse beach',
		type: 				'structure',
		subtypes: 			['area'],
		color: 				['colorless'],
		theme: 				[],
		pick_chance: 		1,
		time: 				1,
		image: 				'cards/corpse_beach.jpg',
		power: 				false,
		armor: 				0,
		health: 			6,
		abilities: 			{summon_mud_crab: 1},
		hero_version: 			{
			theme: 				['subtype_aquatic','ally_creature_death_proc_ability'],
			power: 				false,
			armor: 				0,
			health: 			40,
			abilities: 			{summon_mud_crab: 2},
		},
		quote: '\"The ocean delivers fresh dead from the Great War to its banks, and the mud crabs crawl from the mire to feast on what remains.\"<br/><br/>Credit: Pyrothecat',
	},
	corrupted_guard:{
		name: 				'corrupted guard',
		type: 				'creature',
		subtypes: 			['human','warrior'],
		color: 				['colorless'],
		theme: 				[],
		craft_theme: 		[],
		pick_chance: 		1,
		time: 				1,
		image: 				'cards/corrupted_guard.jpg',
		image_position: 	'top',
		power: 				1,
		armor: 				0,
		health: 			5,
		abilities: 			{guard: 1, strike: 1, weakening_aura: 1},
		hero_version: 			{
			theme: 				['receive_damage_proc_ability','ally_takes_damage_proc_ability','weaken_ability'],
			not_theme: 			['doom_ability','burn_ability','poison_ability','curse_ability','damaging_hero','ally_hero_damaged_proc_ability','type_structure','subtype_rogue','one_health_creature','run_away_ability','subtype_witch','projectile_ability','subtype_undead','subtype_mage','fear_ability'],
			power: 				2,
			armor: 				0,
			health: 			40,
			abilities: 			{strike_unit: 1, weakening_touch: 1, allies_guard: 1},
		},
		quote: '\"Do not dare touch us while we defend our hero.\"',
	},
	corrupted_villager:{
		name: 				'corrupted villager',
		type: 				'creature',
		subtypes: 			['human','villager'],
		color: 				['colorless'],
		theme: 				[],
		craft_theme: 		[],
		pick_chance: 		1,
		time: 				1,
		image: 				'cards/corrupted_villager.jpg',
		image_position: 	'top',
		power: 				1,
		armor: 				0,
		health: 			4,
		abilities: 			{strike: 1, weakening_touch: 2},
		hero_version: 			{
			theme: 				['subtype_villager','dealt_damage_proc_ability'],
			not_theme: 			['burn_ability','poison_ability','doom_ability','empower_ally_ability','subtype_rogue','subtype_animal'],
			power: 				2,
			armor: 				0,
			health: 			40,
			abilities: 			{strike_unit: 1, weakening_touch: 1},
		},
		quote: '\"Something feels off...\"',
	},
	corrupted_warrior:{
		name: 				'corrupted warrior',
		type: 				'creature',
		subtypes: 			['human','warrior'],
		color: 				['colorless'],
		theme: 				[],
		craft_theme: 		[],
		pick_chance: 		1,
		time: 				1,
		image: 				'cards/corrupted_warrior.jpg',
		image_position: 	'top',
		power: 				2,
		armor: 				0,
		health: 			6,
		abilities: 			{strike: 1, weakening_touch: 2},
		hero_version: 			{
			theme: 				['subtype_warrior','dealt_damage_proc_ability'],
			not_theme: 			['burn_ability','poison_ability','doom_ability','empower_ally_ability','subtype_rogue','subtype_animal','subtype_cleric','subtype_witch'],
			power: 				2,
			armor: 				0,
			health: 			40,
			abilities: 			{strike_unit: 1, weakening_touch: 1},
		},
		quote: '\"They will keep attacking while you catch your breath.\"',
	},
	courthouse:{
		name: 				'courthouse',
		type: 				'structure',
		subtypes: 			['clerk'],
		color: 				['colorless'],
		theme: 				[],
		needs_theme: 		[],
		not_theme: 			[],
		craft_theme: 		[],
		pick_chance: 		1,
		time: 				1,
		image: 				'cards/courthouse.jpg',
		image_position: 	'top right',
		power: 				false,
		armor: 				0,
		health: 			5,
		abilities: 			{doom: 2, cleanse: 2},
		hero_version: 			{
			theme: 				['subtype_clerk','doom_ability'],
			not_theme: 			['resurrect_ability','evade_ability','one_health_creature','fragile_ability','poison_ability','burn_ability','damaging_hero','empower_hero_ability','subtype_rogue','subtype_fungus'],
			power: 				false,
			armor: 				0,
			health: 			40,
			abilities: 			{doom: 2, cleanse: 2},
		},
		quote: '\"Justice is blind.\"',
	},
	cow:{
		name: 				'cow',
		type: 				'creature',
		subtypes: 			['animal','hoofed'],
		color: 				['colorless'],
		theme: 				[],
		craft_theme: 		[],
		pick_chance: 		1,
		time: 				1,
		image: 				'cards/cow.jpg',
		power: 				2,
		armor: 				0,
		health: 			5,
		abilities: 			{strike: 1, final_bolster_creature: 3},
		hero_version: 			{
			theme: 				['subtype_hoofed','own_death_proc_ability','subtype_food'],
			not_theme: 			['subtype_rune'],
			power: 				3,
			armor: 				0,
			health: 			40,
			abilities: 			{strike_unit: 1},
		},
		quote: '\"Steak, anyone?\"',
	},
	creepy_mask:{
		name: 				'creepy mask',
		type: 				'artifact',
		subtypes: 			['gear'],
		color: 				['colorless'],
		theme: 				[],
		needs_theme: 		[],
		not_theme: 			[],
		craft_theme: 		[],
		pick_chance: 		1,
		time: 				1,
		image: 				'cards/creepy_mask.jpg',
		power: 				false,
		armor: 				0,
		health: 			false,
		abilities: 			{fearful_hero: 5, slow_enemy_draws: 1},
		quote: '\"Do you dare to go into battle against that?\"',
		max_in_deck: 		2,
	},
	crier:{
		name: 				'crier',
		type: 				'creature',
		subtypes: 			['human','clerk'],
		color: 				['colorless'],
		theme: 				[],
		craft_theme: 		[],
		pick_chance: 		1,
		time: 				1,
		image: 				'cards/crier.jpg',
		power: 				1,
		armor: 				0,
		health: 			5,
		abilities: 			{strike: 1, hasten: 1},
		hero_version: 			{
			theme: 				['draw_cards_ability','subtype_clerk'],
			power: 				2,
			armor: 				0,
			health: 			40,
			abilities: 			{strike_unit: 1, hasten: 1},
		},
		quote: '\"The latest news!\"',
	},
	crow:{
		name: 				'crow',
		type: 				'creature',
		subtypes: 			['animal','bird'],
		color: 				['colorless'],
		theme: 				[],
		craft_theme: 		[],
		pick_chance: 		1,
		time: 				1,
		image: 				'cards/crow.jpg',
		power: 				1,
		armor: 				0,
		health: 			1,
		abilities: 			{seek_enemy: 1, strike: 1, dooming_touch: 3, flying: 5},
		hero_version: 			{
			theme: 				['healing_ability','doom_ability','evading_hero'],
			not_theme: 			['fortify_ability','ally_hero_damaged_proc_ability','type_add_card_to_deck_ability','subtype_automaton','subtype_food'],
			power: 				1,
			armor: 				0,
			health: 			40,
			abilities: 			{strike_unit: 1, doom_all: 1, flying: 5},
		},
		quote: '\"They say it is bad luck to see those.\"',
	},
	crown_of_flames:{
		name: 				'crown of flames',
		type: 				'artifact',
		subtypes: 			['gear'],
		color: 				['colorless'],
		theme: 				['burn_ability'],
		needs_theme: 		['burn_ability'],
		craft_theme: 		[],
		pick_chance: 		1,
		time: 				1,
		image: 				'cards/crown_of_flames.jpg',
		power: 				false,
		armor: 				0,
		health: 			false,
		abilities: 			{empowering_fire_hv: 1},
		quote: '\"Kings of the flame realm wear that.\"',
		max_in_deck: 		1,
	},
	crypt:{
		name: 				'crypt',
		type: 				'structure',
		subtypes: 			['wall'],
		color: 				['colorless'],
		theme: 				['subtype_undead','add_creature_card_to_deck_ability','resurrect_ability','ally_creature_death_proc_ability'],
		not_theme: 			['type_structure'],
		craft_theme: 		[],
		pick_chance: 		1,
		time: 				1,
		image: 				'cards/crypt.jpg',
		power: 				false,
		armor: 				0,
		health: 			5,
		abilities: 			{raise_skeletons: 5, bolstering_deaths: 1},
		hero_version: 			{
			theme: 				['subtype_undead','add_creature_card_to_deck_ability','ally_creature_death_proc_ability','add_creature_card_to_grave_ability'],
			not_theme: 			['burn_ability','doom_ability','subtype_insect','movement_ability','empower_hero_ability','damaging_hero'],
			power: 				false,
			armor: 				0,
			health: 			40,
			abilities: 			{raise_skeletons: 5, bolstering_deaths: 1},
		},
		quote: '\"Bury them, we will bring them back.\"',
	},
	cursed_archer:{
		name: 				'cursed archer',
		type: 				'creature',
		subtypes: 			['human','archer'],
		color: 				['colorless'],
		theme: 				[],
		craft_theme: 		[],
		pick_chance: 		1,
		time: 				1,
		image: 				'cards/cursed_archer.jpg',
		image_position: 	'top',
		power: 				1,
		armor: 				0,
		health: 			5,
		abilities: 			{shoot: 1, cursed_touch: 2},
		hero_version: 			{
			theme: 				['subtype_archer','curse_ability'],
			not_theme: 			['subtype_witch'],
			power: 				2,
			armor: 				0,
			health: 			40,
			abilities: 			{shoot_unit: 1, cursed_touch: 1},
		},
		quote: '\"Curse them from afar!\"',
	},
	cursed_bug:{
		name: 				'cursed bug',
		type: 				'creature',
		subtypes: 			['animal','insect'],
		color: 				['colorless'],
		theme: 				[],
		needs_theme: 		[],
		craft_theme: 		[],
		pick_chance: 		1,
		time: 				1,
		image: 				'cards/cursed_bug.jpg',
		power: 				1,
		armor: 				0,
		health: 			1,
		abilities: 			{empowering_curses: 1, strike: 1, cursed_touch: 1},
		hero_version: 			{
			theme: 				['subtype_insect','curse_ability'],
			not_theme: 			['subtype_rogue','subtype_villager','subtype_warrior','grant_stealth_ability','retreat_ability','buff_hero_ability','ally_hero_damaged_proc_ability','enemy_damaged_by_hero_proc_ability','cleanse_ally_ability'],
			power: 				1,
			armor: 				0,
			health: 			40,
			abilities: 			{empowering_curses: 1, strike_unit: 1, cursed_touch: 1},
		},
		quote: '\"It might be small, but it\'s bite leaves a mark.\"',
	},
	cursed_gravestone:{
		name: 				'cursed gravestone',
		type: 				'artifact',
		subtypes: 			['trinket'],
		color: 				['colorless'],
		theme: 				[],
		needs_theme: 		['ally_creature_death_proc_ability'],
		not_theme: 			['type_structure'],
		craft_theme: 		[],
		pick_chance: 		1,
		time: 				1,
		image: 				'cards/cursed_gravestone.jpg',
		power: 				false,
		armor: 				0,
		health: 			false,
		abilities: 			{cursed_deaths: 1},
		quote: '\"It curses your soul.\"',
		max_in_deck: 		2,
	},
	cursed_guard:{
		name: 				'cursed guard',
		type: 				'creature',
		subtypes: 			['human','warrior'],
		color: 				['colorless'],
		theme: 				[],
		craft_theme: 		[],
		pick_chance: 		1,
		time: 				1,
		image: 				'cards/cursed_guard.jpg',
		image_position: 	'top',
		power: 				1,
		armor: 				0,
		health: 			5,
		abilities: 			{strike: 1, cursed_aura: 1, guard: 1},
		hero_version: 			{
			theme: 				['receive_damage_proc_ability','ally_takes_damage_proc_ability','curse_ability'],
			not_theme: 			['doom_ability','poison_ability','burn_ability','damaging_hero','ally_hero_damaged_proc_ability','type_structure','subtype_rogue','one_health_creature','run_away_ability','projectile_ability','subtype_undead','subtype_mage','fear_ability'],
			power: 				2,
			armor: 				0,
			health: 			40,
			abilities: 			{strike_unit: 1, cursed_touch: 1, allies_guard: 1},
		},
		quote: '\"We will defend our hero with curses.\"',
	},
	cursed_night:{
		name: 				'cursed night',
		type: 				'spell',
		subtypes: 			['ritual'],
		color: 				['colorless'],
		theme: 				['aoe'],
		craft_theme: 		[],
		pick_chance: 		1,
		time: 				1,
		image: 				'cards/dark_night.jpg',
		power: 				false,
		armor: 				0,
		health: 			false,
		abilities: 			{curse_all: 1, echo: 1},
		quote: '\"Make sure you come home before dark.\"',
		max_in_deck: 		1,
	},
	cursed_robes:{
		name: 				'cursed robes',
		type: 				'artifact',
		subtypes: 			['gear'],
		color: 				['colorless'],
		theme: 				[],
		needs_theme: 		['curse_ability','ally_hero_damaged_proc_ability'],
		not_theme: 			[],
		craft_theme: 		[],
		pick_chance: 		1,
		time: 				1,
		image: 				'cards/cursed_robes.jpg',
		image_position: 	'top',
		power: 				false,
		armor: 				0,
		health: 			false,
		abilities: 			{cursed_hero: 1},
		quote: '\"The highest fashion for the witch society.\"',
	},
	cursed_rune:{
		name: 				'cursed rune',
		type: 				'artifact',
		subtypes: 			['rune'],
		color: 				['colorless'],
		theme: 				['subtype_witch'],
		not_theme: 			[],
		craft_theme: 		[],
		pick_chance: 		1,
		time: 				1,
		image: 				'cards/cursed_rune.jpg',
		power: 				false,
		armor: 				0,
		health: 			false,
		abilities: 			{final_curse_all: 2, fragile: 100},
		quote: '\"Are you sure you want to touch me?\"',
	},
	cursed_scarecrow:{
		name: 				'cursed scarecrow',
		type: 				'structure',
		subtypes: 			['wall'],
		color: 				['colorless'],
		theme: 				[],
		not_theme: 			['damaging_hero'],
		craft_theme: 		[],
		pick_chance: 		0,
		time: 				1,
		image: 				'cards/cursed_scarecrow.jpg',
		image_position: 	'top',
		power: 				2,
		armor: 				0,
		health: 			5,
		abilities: 			{strike: 1, cursed_touch: 2, fearful_aura: 1, turn_scarecrow: 1},
		quote: '\"It scares away more then just crows.\"',
	},
	cursed_skeleton:{
		name: 				'cursed skeleton',
		type: 				'creature',
		subtypes: 			['undead'],
		color: 				['colorless'],
		theme: 				['resurrect_ability'],
		craft_theme: 		[],
		pick_chance: 		1,
		time: 				1,
		image: 				'cards/cursed_skeleton.jpg',
		image_position: 	'top',
		power: 				1,
		armor: 				0,
		health: 			1,
		abilities: 			{strike: 1, cursed_touch: 1, gain_resurrect_charge: 1, undead: 1},
		hero_version: 			{
			theme: 				['resurrect_ability','curse_ability','ally_creature_death_proc_ability'],
			not_theme: 			['type_structure','evade_ability','movement_ability','sacrifice_ally_ability','burn_ability','poison_ability','doom_ability'],
			power: 				2,
			armor: 				0,
			health: 			40,
			abilities: 			{strike_unit: 1, cursed_touch: 1, gain_resurrect_charge: 1, undead: 1},
		},
		quote: '\"Cursed in life, cursed in death.\"',
	},
	cursed_tower:{ 
		name: 				'cursed tower',
		type: 				'structure',
		subtypes: 			['tower','witch'],
		color: 				['colorless'],
		theme: 				[],
		not_theme: 			[],
		craft_theme: 		[],
		pick_chance: 		1,
		time: 				1,
		image: 				'cards/dark_tower.jpg',
		image_position: 	'top',
		power: 				false,
		armor: 				0,
		health: 			8,
		abilities: 			{curse_all: 1, fortify_self: 1},
		hero_version: 			{
			theme: 				['projectile_ability','repairing_ability','fortifying_hero'],
			not_theme: 			['empower_hero_ability','damaging_hero'],
			power: 				false,
			armor: 				0,
			health: 			40,
			abilities: 			{curse_all: 1, fortify_self: 1},
		},
		quote: '\"They say an ancient witch used to live there.\"',
	},
	dance_of_the_dead:{
		name: 				'dance of the dead',
		type: 				'spell',
		subtypes: 			['ritual'],
		color: 				['colorless'],
		theme: 				['aoe','ally_creature_death_proc_ability','subtype_undead'],
		not_theme: 			['subtype_mage','add_creature_card_to_deck_ability'],
		craft_theme: 		[],
		pick_chance: 		1,
		time: 				1,
		image: 				'cards/dance_of_the_dead.jpg',
		power: 				false,
		armor: 				0,
		health: 			false,
		abilities: 			{summon_ghost: 5, no_allies: 1},
		quote: '\"Spooky, scary... ghosts.\"',
		max_in_deck: 		1,
	},
	dark_bug:{
		name: 				'dark bug',
		type: 				'creature',
		subtypes: 			['animal','insect'],
		color: 				['colorless'],
		theme: 				[],
		needs_theme: 		[],
		craft_theme: 		[],
		pick_chance: 		1,
		time: 				1,
		image: 				'cards/dark_bug.jpg',
		power: 				1,
		armor: 				0,
		health: 			1,
		abilities: 			{empowering_doom: 1, strike: 1, dooming_touch: 1, flying: 5},
		hero_version: 			{
			theme: 				['subtype_insect','doom_ability','evading_hero'],
			not_theme: 			['subtype_rogue','subtype_villager','subtype_witch','subtype_warrior','grant_stealth_ability','retreat_ability','buff_hero_ability','ally_hero_damaged_proc_ability','enemy_damaged_by_hero_proc_ability'],
			power: 				1,
			armor: 				0,
			health: 			40,
			abilities: 			{empowering_doom: 1, strike_unit: 1, dooming_touch: 1, flying: 5},
		},
		quote: '\"It might be small, but it\'s bite seals your fate.\"',
	},
	dark_fortress:{
		name: 				'dark fortress',
		type: 				'structure',
		subtypes: 			['wall','fortress'],
		color: 				['colorless'],
		theme: 				['subtype_witch'],
		not_theme: 			[],
		craft_theme: 		[],
		pick_chance: 		1,
		time: 				1,
		image: 				'cards/dark_fortress.jpg',
		power: 				false,
		armor: 				0,
		health: 			12,
		abilities: 			{doom_all: 2, fortify_self: 2},
		hero_version: 			{
			theme: 				['curse_ability', 'repairing_ability','fortifying_hero'],
			not_theme: 			['empower_hero_ability','damaging_hero'],
			power: 				false,
			armor: 				0,
			health: 			40,
			abilities: 			{doom_all: 2, fortify_self: 1},
		},
		quote: '\"Please tell me we do not have to go there.\"',
	},
	dark_guard:{
		name: 				'dark guard',
		type: 				'creature',
		subtypes: 			['human','warrior'],
		color: 				['colorless'],
		theme: 				[],
		craft_theme: 		[],
		pick_chance: 		1,
		time: 				1,
		image: 				'cards/dark_guard.jpg',
		image_position: 	'top',
		power: 				1,
		armor: 				0,
		health: 			5,
		abilities: 			{strike: 1, dooming_aura: 1, guard: 1},
		hero_version: 			{
			theme: 				['receive_damage_proc_ability','ally_takes_damage_proc_ability','doom_ability'],
			not_theme: 			['burn_ability','poison_ability','curse_ability','damaging_hero','ally_hero_damaged_proc_ability','type_structure','subtype_rogue','one_health_creature','run_away_ability','subtype_witch','projectile_ability','subtype_undead','subtype_mage','fear_ability'],
			power: 				2,
			armor: 				0,
			health: 			40,
			abilities: 			{strike_unit: 1, dooming_touch: 1, allies_guard: 1},
		},
		quote: '\"We will defend our hero with patience.\"',
	},
	dark_harvest:{
		name: 				'dark harvest',
		type: 				'spell',
		subtypes: 			['ritual'],
		color: 				['colorless'],
		theme: 				[],
		needs_theme: 		['doom_ability','subtype_ritual'],
		craft_theme: 		[],
		pick_chance: 		1,
		time: 				1,
		image: 				'cards/dark_harvest.jpg',
		image_position: 	'top',
		power: 				false,
		armor: 				0,
		health: 			false,
		abilities: 			{reap: 1, doom_all_on_kill: 2},
		quote: '\"One will come, the rest will join soon.\"',
		max_in_deck: 		1,
	},
	dark_howl:{
		name: 				'dark howl',
		type: 				'spell',
		subtypes: 			['ritual'],
		color: 				['colorless'],
		theme: 				['aoe'],
		needs_theme: 		['doom_ability','subtype_ritual','fear_ability','stun_ability'],
		not_theme: 			['subtype_cleric'],
		craft_theme: 		[],
		pick_chance: 		1,
		time: 				1,
		image: 				'cards/dark_howl.jpg',
		image_position: 	'top',
		power: 				false,
		armor: 				0,
		health: 			false,
		abilities: 			{doom_all: 1, fear: 1, stun: 10},
		quote: '\"Did you hear that? Let\'s get out of here!\"',
		max_in_deck: 		1,
	},
	dark_knight:{
		name: 				'dark knight',
		type: 				'creature',
		subtypes: 			['animal','hoofed','human','warrior'],
		color: 				['colorless'],
		theme: 				[],
		craft_theme: 		[],
		pick_chance: 		1,
		time: 				1,
		image: 				'cards/dark_knight.jpg',
		image_position: 	'top',
		power: 				3,
		armor: 				0,
		health: 			6,
		abilities: 			{charge: 1, strike: 1, trample: 1, dooming_aura: 2},
		hero_version: 			{
			theme: 				['buff_hero_ability','empower_hero_ability','heal_hero_ability'],
			not_theme: 			['fragile_ability','grant_stealth_ability'],
			power: 				2,
			armor: 				0,
			health: 			40,
			abilities: 			{strike_unit: 1, trample: 1, enrage_hv: 5, dooming_aura: 1},
		},
		quote: '\"Once provoked, he will ride you down.\"',
	},
	dark_robes:{
		name: 				'dark robes',
		type: 				'artifact',
		subtypes: 			['gear'],
		color: 				['colorless'],
		theme: 				[],
		needs_theme: 		['doom_ability','ally_hero_damaged_proc_ability'],
		not_theme: 			[],
		craft_theme: 		[],
		pick_chance: 		1,
		time: 				1,
		image: 				'cards/dark_robes.jpg',
		image_position: 	'top',
		power: 				false,
		armor: 				0,
		health: 			false,
		abilities: 			{doomed_hero: 1},
		quote: '\"Come join me in darkness.\"',
	},
	dark_rogue:{
		name: 				'dark rogue',
		type: 				'creature',
		subtypes: 			['human','rogue'],
		color: 				['colorless'],
		theme: 				[],
		craft_theme: 		[],
		pick_chance: 		1,
		time: 				1,
		image: 				'cards/dark_rogue.jpg',
		image_position: 	'top',
		power: 				1,
		armor: 				0,
		health: 			4,
		abilities: 			{strike: 1, dooming_touch: 2, evade: 3},
		hero_version: 			{
			theme: 				['subtype_rogue','doom_ability','heal_hero_ability'],
			not_theme: 			['ally_creature_death_proc_ability','subtype_undead','subtype_witch','subtype_warrior','subtype_animal','burn_ability','subtype_cleric','ally_hero_damaged_proc_ability','destroy_ability','kill_proc_ability'],
			power: 				2,
			armor: 				0,
			health: 			40,
			abilities: 			{strike_unit: 1, dooming_touch: 2, evade: 3},
		},
		quote: '\"Her strikes leave a mark.\"',
	},
	dark_shield:{
		name: 				'dark shield',
		type: 				'artifact',
		subtypes: 			['gear'],
		color: 				['colorless'],
		theme: 				['ally_hero_damaged_proc_ability'],
		needs_theme: 		[],
		not_theme: 			['evade_ability','movement_ability','fear_ability','subtype_rogue','damaging_hero','subtype_animal','fortify_ability'],
		craft_theme: 		[],
		pick_chance: 		1,
		time: 				1,
		image: 				'cards/dark_shield.jpg',
		power: 				false,
		armor: 				0,
		health: 			false,
		abilities: 			{fortify_hero: 1, doomed_hero: 1},
		quote: '\"When they hurt you, their fate is sealed.\"',
		max_in_deck: 		1,
	},
	dark_soldier:{
		name: 				'dark soldier',
		type: 				'creature',
		subtypes: 			['human','warrior'],
		color: 				['colorless'],
		theme: 				[],
		craft_theme: 		[],
		pick_chance: 		1,
		time: 				1,
		image: 				'cards/dark_soldier.jpg',
		image_position: 	'top',
		power: 				2,
		armor: 				0,
		health: 			5,
		abilities: 			{strike: 1, dooming_aura: 2, plated: 1, guard: 1},
		hero_version: 			{
			theme: 				['doom_ability','subtype_warrior'],
			not_theme: 			['fragile_ability','any_spell_card_played_proc_ability','poison_ability','burn_ability','curse_ability','weaken_ability','fortify_ability','subtype_undead','subtype_fungus','subtype_cleric','subtype_rogue','subtype_archer'],
			power: 				2,
			armor: 				0,
			health: 			40,
			abilities: 			{strike_unit: 1, dooming_aura: 1, plated: 1},
		},
		quote: '\"Face your doom.\"',
	},
	dark_witch:{
		name: 				'dark witch',
		type: 				'creature',
		subtypes: 			['human','witch'],
		color: 				['colorless'],
		theme: 				[],
		craft_theme: 		[],
		pick_chance: 		1,
		time: 				1,
		image: 				'cards/dark_witch.jpg',
		image_position: 	'top',
		power: 				1,
		armor: 				0,
		health: 			5,
		abilities: 			{curse: 1, doom: 1, strike: 1},
		hero_version: 			{
			theme: 				['doom_ability','curse_ability'],
			not_theme: 			['poison_ability','burn_ability','subtype_archer','type_structure','subtype_warrior'],
			power: 				1,
			armor: 				0,
			health: 			40,
			abilities: 			{curse: 1, doom: 2, strike_unit: 1},
		},
		quote: '\"You will be consumed by darkness.\"',
	},
	daunting_gaze:{
		name: 				'daunting gaze',
		type: 				'spell',
		subtypes: 			['ritual'],
		color: 				['colorless'],
		theme: 				[],
		needs_theme: 		[],
		not_theme: 			['stun_ability'],
		craft_theme: 		[],
		pick_chance: 		1,
		time: 				1,
		image: 				'cards/daunting_gaze.jpg',
		power: 				false,
		armor: 				0,
		health: 			false,
		abilities: 			{weaken: 1, stun: 1, echo: 1},
		quote: '\"Stop staring at me!\"',
		max_in_deck: 	1,
	},
	death_cleric:{
		name: 				'death cleric',
		type: 				'creature',
		subtypes: 			['human','cleric'],
		color: 				['colorless'],
		theme: 				[],
		needs_theme: 		['resurrect_ability','summon_creature_ability','ally_creature_death_proc_ability'],
		craft_theme: 		[],
		pick_chance: 		1,
		time: 				1,
		image: 				'cards/death_cleric.jpg',
		image_position: 	'top',
		power: 				1,
		armor: 				0,
		health: 			5,
		abilities: 			{strike: 1, bolstering_deaths: 1},
		hero_version: 			{
			theme: 				['ally_creature_death_proc_ability','resurrect_ability','summon_creature_ability'],
			not_theme: 			['movement_ability','damaging_hero','doom_ability','poison_ability','burn_ability','subtype_insect','type_structure'],
			power: 				1,
			armor: 				0,
			health: 			40,
			abilities: 			{strike_unit: 1, bolstering_deaths: 1},
		},
		quote: '\"There is serenity in death.\"',
	},
	death_mage:{
		name: 				'death mage',
		type: 				'creature',
		subtypes: 			['human','mage'],
		color: 				['colorless'],
		theme: 				[],
		needs_theme: 		['ally_creature_death_proc_ability'],
		craft_theme: 		[],
		pick_chance: 		1,
		time: 				1,
		image: 				'cards/death_mage.jpg',
		image_position: 	'top',
		power: 				false,
		armor: 				0,
		health: 			5,
		abilities: 			{arcane_bolt: 1, death_bolt: 1},
		hero_version: 			{
			theme: 				['ally_creature_death_proc_ability','resurrect_ability','summon_creature_ability','damaging_hero'],
			not_theme: 			['movement_ability','empower_hero_ability','doom_ability','poison_ability','curse_ability','subtype_insect','type_structure'],
			power: 				false,
			armor: 				0,
			health: 			40,
			abilities: 			{arcane_bolt: 1, death_bolt: 1},
		},
		quote: '\"Once an ally dies, she will fire the energy released at the enemy.\"',
	},
	death_stroke:{
		name: 				'death stroke',
		type: 				'spell',
		subtypes: 			['tactic'],
		color: 				['colorless'],
		theme: 				['stun_ability'],
		needs_theme: 		['stun_ability'],
		craft_theme: 		[],
		pick_chance: 		1,
		time: 				1,
		image: 				'cards/death_stroke.jpg',
		power: 				false,
		armor: 				0,
		health: 			false,
		abilities: 			{destroy_stunned: 1, echo: 1},
		quote: '\"Hit them while they are down.\"',
		max_in_deck: 		1,
	},
	death_warrant:{
		name: 				'death warrant',
		type: 				'artifact',
		subtypes: 			['document'],
		color: 				['colorless'],
		theme: 				['subtype_clerk','aoe','artifact_death_proc_ability'],
		not_theme: 			[],
		craft_theme: 		[],
		pick_chance: 		1,
		time: 				1,
		image: 				'cards/death_warrant.jpg',
		power: 				false,
		armor: 				0,
		health: 			false,
		abilities: 			{final_destroy_creature: 1, fragile: 100},
		quote: '\"Ready to be signed.\"',
		max_in_deck: 		1,
	},
	doomed_archer:{
		name: 				'doomed archer',
		type: 				'creature',
		subtypes: 			['human','archer'],
		color: 				['colorless'],
		theme: 				[],
		craft_theme: 		[],
		pick_chance: 		1,
		time: 				1,
		image: 				'cards/doomed_archer.jpg',
		image_position: 	'top',
		power: 				1,
		armor: 				0,
		health: 			5,
		abilities: 			{shoot: 1, dooming_touch: 2},
		hero_version: 			{
			theme: 				['subtype_archer','doom_ability'],
			not_theme: 			['subtype_witch','poison_ability'],
			power: 				2,
			armor: 				0,
			health: 			40,
			abilities: 			{shoot_unit: 1, dooming_touch: 1},
		},
		quote: '\"Seal their fate from afar!\"',
	},
	dooming_skull:{
		name: 				'dooming skull',
		type: 				'artifact',
		subtypes: 			['trinket'],
		color: 				['colorless'],
		theme: 				['subtype_cleric'],
		needs_theme: 		[],
		not_theme: 			[],
		craft_theme: 		[],
		pick_chance: 		1,
		time: 				1,
		image: 				'cards/dooming_skull.jpg',
		power: 				false,
		armor: 				0,
		health: 			false,
		abilities: 			{doom: 1},
		quote: '\"Do not point that thing at me!\"',
	},
	dorrick:{
		name: 				'dorrick',
		type: 				'creature',
		subtypes: 			['human','rogue'],
		color: 				['colorless'],
		craft_theme: 		[],
		pick_chance: 		1,
		time: 				1,
		image: 				'cards/dorrick.jpg',
		image_position: 	'top',
		power: 				2,
		armor: 				0,
		health: 			5,
		abilities: 			{run_away: 1, hide: 1, strike: 1, steal: 1},
		hero_version: 			{
			theme: 				['subtype_rogue','evading_hero'],
			power: 				2,
			armor: 				0,
			health: 			40,
			abilities: 			{strike_unit: 1, steal: 1, hide: 1},
		},
		quote: '\"Unlike Horrick, Dorrick survived the great war.\"',
		unique: true,
	},
	druid:{
		name: 				'druid',
		type: 				'creature',
		subtypes: 			['human','cleric'],
		color: 				['colorless'],
		theme: 				[],
		craft_theme: 		[],
		pick_chance: 		1,
		time: 				1,
		image: 				'cards/druid.jpg',
		image_position: 	'top',
		power: 				1,
		armor: 				0,
		health: 			5,
		abilities: 			{strike: 1, heal: 1, cleanse: 1},
		hero_version: 			{
			theme: 				['subtype_cleric','active_healing_ability','cleanse_ally_ability'],
			not_theme: 			['burn_ability','subtype_food','subtype_potion','poison_ability','fortify_ability'],
			power: 				1,
			armor: 				0,
			health: 			40,
			abilities: 			{strike_unit: 1, heal: 1, cleanse: 1},
		},
		quote: '\"She comes from the forest.\"',
	},
	eager_cadet:{
		name: 				'eager cadet',
		type: 				'creature',
		subtypes: 			['human','warrior'],
		color: 				['colorless'],
		theme: 				[],
		craft_theme: 		[],
		pick_chance: 		1,
		time: 				1,
		image: 				'cards/eager_cadet.jpg',
		power: 				1,
		armor: 				0,
		health: 			5,
		abilities: 			{strike: 1, adrenaline: 10},
		hero_version: 			{
			theme: 				['subtype_warrior','empower_hero_ability'],
			not_theme: 			['burn_ability','poison_ability','doom_ability','empower_ally_ability'],
			power: 				2,
			armor: 				0,
			health: 			40,
			abilities: 			{strike_unit: 1, adrenaline_hv: 4},
		},
		quote: '\"I will show you I can fight!\"',
	},
	eagle:{
		name: 				'eagle',
		type: 				'creature',
		subtypes: 			['animal','bird','carnivore'],
		color: 				['colorless'],
		theme: 				[],
		craft_theme: 		[],
		pick_chance: 		1,
		time: 				1,
		image: 				'cards/eagle.jpg',
		image_position: 	'top left',
		power: 				2,
		armor: 				0,
		health: 			2,
		abilities: 			{strike: 1, precision: 1, flying: 5, morph_griffin_lion: 1},
		hero_version: 			{
			theme: 				['subtype_carnivore','flying_ability'],
			not_theme: 			['subtype_plant','subtype_human','one_health_creature'],
			power: 				2,
			armor: 				0,
			health: 			40,
			abilities: 			{strike_unit: 1, precision: 1, flying: 5},
		},
		quote: '\"The king of the sky.\"',
	},
	elephant:{
		name: 				'elephant',
		type: 				'creature',
		subtypes: 			['animal','trunked'],
		color: 				['colorless'],
		theme: 				[],
		craft_theme: 		[],
		pick_chance: 		1,
		time: 				1,
		image: 				'cards/elephant.jpg',
		image_position: 	'top',
		power: 				3,
		armor: 				0,
		health: 			8,
		abilities: 			{strike: 1, trample: 1, enrage: 5},
		hero_version: 			{
			theme: 				['subtype_trunked','heal_hero_ability','empower_hero_ability','ally_hero_damaged_proc_ability','run_away_ability'],
			not_theme: 			['burn_ability','fragile_ability','fear_ability','break_ability'],
			power: 				1,
			armor: 				0,
			health: 			40,
			abilities: 			{strike_unit: 1, trample: 1, enrage_hv: 10},
		},
		quote: '\"Do not give it room to charge!\"',
	},
	enchantress:{
		name: 				'enchantress',
		type: 				'creature',
		subtypes: 			['human','mage'],
		color: 				['colorless'],
		theme: 				['artifact_death_proc_ability'],
		needs_theme: 		[],
		craft_theme: 		[],
		pick_chance: 		1,
		time: 				1,
		image: 				'cards/enchantress.jpg',
		image_position: 	'top left',
		power: 				1,
		armor: 				0,
		health: 			5,
		abilities: 			{strike: 1, bring_fragile_artifact: 1},
		hero_version: 			{
			theme: 				['subtype_mage','artifact_death_proc_ability','reclaim_artifact_ability'],
			not_theme: 			['empower_ally_ability','damaging_hero','empower_hero_ability','subtype_food','subtype_potion','subtype_arcane','retreat_ability'],
			power: 				1,
			armor: 				0,
			health: 			40,
			abilities: 			{strike_unit: 1, summon_fragile_artifact: 4},
		},
		quote: '\"She will unlock the true power of those artifacts.\"',
	},
	engineer:{
		name: 				'engineer',
		type: 				'creature',
		subtypes: 			['human','villager'],
		color: 				['colorless'],
		theme: 				['subtype_automaton'],
		not_theme: 			[],
		craft_theme: 		[],
		pick_chance: 		1,
		time: 				1,
		image: 				'cards/engineer.jpg',
		image_position: 	'top',
		power: 				1,
		armor: 				0,
		health: 			5,
		abilities: 			{strike: 1, bring_automaton: 1},
		hero_version: 			{
			theme: 				['subtype_automaton','repairing_ability','summon_structure_ability','structure_death_proc_ability'],
			not_theme: 			['subtype_rogue'],
			power: 				2,
			armor: 				0,
			health: 			40,
			abilities: 			{strike_unit: 1, craft_automaton: 2},
		},
		quote: '\"And if you connect the nut to the cog, it works!\"',
	},
	entomologist:{
		name: 				'entomologist',
		type: 				'creature',
		subtypes: 			['human','clerk'],
		color: 				['colorless'],
		theme: 				['subtype_insect'],
		not_theme: 			['sacrifice_ally_ability','subtype_undead','resurrect_ability'],
		craft_theme: 		[],
		pick_chance: 		1,
		time: 				1,
		image: 				'cards/entomologists.jpg',
		image_position: 	'top',
		power: 				1,
		armor: 				0,
		health: 			5,
		abilities: 			{strike: 1, bring_insect: 1},
		hero_version: 			{
			theme: 				['subtype_insect','subtype_clerk'],
			power: 				1,
			armor: 				0,
			health: 			40,
			abilities: 			{strike_unit: 1, summon_insects: 4},
		},
		quote: '\"They may be small, but very interesting.\"',
	},
	eruption:{
		name: 				'eruption',
		type: 				'spell',
		subtypes: 			['event'],
		color: 				['colorless'],
		theme: 				['aoe'],
		craft_theme: 		[],
		pick_chance: 		1,
		time: 				1,
		image: 				'cards/volcano.jpg',
		power: 				false,
		armor: 				0,
		health: 			false,
		abilities: 			{burn_all: 4},
		quote: '\"Run away!\"',
	},
	falcon:{
		name: 				'falcon',
		type: 				'creature',
		subtypes: 			['animal','bird'],
		color: 				['colorless'],
		theme: 				[],
		craft_theme: 		[],
		pick_chance: 		1,
		time: 				1,
		image: 				'cards/falcon.jpg',
		power: 				1,
		armor: 				0,
		health: 			1,
		abilities: 			{seek_enemy: 1, strike: 1, precision: 1, adrenaline: 10, flying: 5},
		hero_version: 			{
			theme: 				['flying_ability','empower_hero_ability','heal_hero_ability','buff_hero_ability'],
			not_theme: 			['subtype_potion','type_structure','burn_ability','poison_ability','doom_ability','destroy_ability','grant_flying_ability'],
			power: 				1,
			armor: 				0,
			health: 			40,
			abilities: 			{strike_unit: 1, precision: 1, adrenaline_hv: 3, flying: 5},
		},
		quote: '\"Trained for the hunt.\"',
	},
	farmer:{
		name: 				'farmer',
		type: 				'creature',
		subtypes: 			['human','villager'],
		color: 				['colorless'],
		theme: 				[],
		craft_theme: 		[],
		pick_chance: 		1,
		time: 				1,
		image: 				'cards/farmer.jpg',
		image_position: 	'top',
		power: 				1,
		armor: 				0,
		health: 			5,
		abilities: 			{empowered_by_enemies: 1, strike: 1},
		hero_version: 			{
			theme: 				['subtype_villager','buff_hero_ability'],
			not_theme: 			['burn_ability','empower_hero_ability','poison_ability','doom_ability','ally_creature_death_proc_ability','summon_structure_ability','empower_ally_ability'],
			power: 				1,
			armor: 				0,
			health: 			40,
			abilities: 			{empowered_by_enemies: 1, strike_unit: 1},
		},
		quote: '\"Just let us farm in peace!\"',
	},
	fated_gravestone:{
		name: 				'fated gravestone',
		type: 				'artifact',
		subtypes: 			['trinket'],
		color: 				['colorless'],
		theme: 				[],
		needs_theme: 		['ally_creature_death_proc_ability'],
		not_theme: 			[],
		craft_theme: 		[],
		pick_chance: 		1,
		time: 				1,
		image: 				'cards/fated_gravestone.jpg',
		power: 				false,
		armor: 				0,
		health: 			false,
		abilities: 			{dooming_deaths: 1},
		quote: '\"It calls your soul.\"',
		max_in_deck: 		2,
	},
	fenrir:{
		name: 				'fenrir',
		type: 				'creature',
		subtypes: 			['animal','carnivore'],
		color: 				['colorless'],
		theme: 				[],
		not_theme: 			[],
		craft_theme: 		[],
		pick_chance: 		1,
		time: 				1,
		image: 				'cards/fenrir.jpg',
		power: 				8,
		armor: 				0,
		health: 			8,
		abilities: 			{strike: 1, burning_entry: 2, feast: 2},
		hero_version: 			{
			theme: 				['damaging_hero','burn_ability'],
			not_theme: 			['evade_ability','poison_ability','thorns_ability','sacrifice_ally_ability','retreat_ability','cleanse_ally_ability','movement_ability'],
			power: 				2,
			armor: 				0,
			health: 			40,
			abilities: 			{strike_unit: 1, burning_aura: 1, feast: 1},
		},
		quote: '\"<i>Fenrir will go forth with his mouth opened wide, his upper jaw touching the sky and his lower jaw the earth, and flames will burn from his eyes and nostrils.</i>\"<br/>Gylfaginning chapter 51',
		unique: true,
	},
	fiery_sacrifice:{
		name: 				'fiery sacrifice',
		type: 				'spell',
		subtypes: 			['ritual'],
		color: 				['colorless'],
		theme: 				['aoe','ally_creature_death_proc_ability','hasten_ability'],
		not_theme: 			['subtype_mage','subtype_undead','resurrect_ability'],
		needs_theme: 		['sacrifice_ally_ability','summon_creature_ability','subtype_clerk','hasten_ability'],
		craft_theme: 		[],
		pick_chance: 		1,
		time: 				1,
		image: 				'cards/fiery_sacrifice.jpg',
		image_position: 	'top',
		power: 				false,
		armor: 				0,
		health: 			false,
		abilities: 			{reap_ally: 1, flaming_kills: 3},
		quote: '\"For the lord of flame!\"',
		max_in_deck: 		1,
	},
	fire_assassin:{
		name: 				'fire assassin',
		type: 				'creature',
		subtypes: 			['human','rogue'],
		color: 				['colorless'],
		theme: 				[],
		needs_theme: 		['evade_ability','subtype_rogue','burn_ability'],
		craft_theme: 		[],
		pick_chance: 		1,
		time: 				1,
		image: 				'cards/fire_assassin.jpg',
		image_position: 	'top',
		power: 				2,
		armor: 				0,
		health: 			4,
		abilities: 			{run_away: 1, strike: 1, ignites: 1, evade: 3, stealth: 1},
		hero_version: 			{
			theme: 				['subtype_rogue','ignite_ability'],
			not_theme: 			['grant_stealth_ability','any_spell_card_played_proc_ability','poison_ability','doom_ability','curse_ability'],
			power: 				2,
			armor: 				0,
			health: 			40,
			abilities: 			{strike_unit: 1, ignites: 1, hide: 1},
		},
		quote: '\"You will not see him until you feel it burn.\"',
	},
	fire_bug:{
		name: 				'fire bug',
		type: 				'creature',
		subtypes: 			['animal','insect'],
		color: 				['colorless'],
		theme: 				[],
		needs_theme: 		[],
		craft_theme: 		[],
		pick_chance: 		1,
		time: 				1,
		image: 				'cards/fire_bug.jpg',
		power: 				1,
		armor: 				0,
		health: 			1,
		abilities: 			{empowering_fire: 1, strike: 1, ignites: 1, flying: 5},
		hero_version: 			{
			theme: 				['subtype_insect','burn_ability','evading_hero'],
			not_theme: 			['subtype_rogue','subtype_villager','subtype_witch','subtype_warrior','grant_stealth_ability','retreat_ability','buff_hero_ability','ally_hero_damaged_proc_ability','enemy_damaged_by_hero_proc_ability','poison_ability','doom_ability'],
			power: 				1,
			armor: 				0,
			health: 			40,
			abilities: 			{empowering_fire: 1, strike_unit: 1, ignites: 1, flying: 5},
		},
		quote: '\"It might be small, but it\'s bite burns.\"',
	},
	fire_cleric:{
		name: 				'fire cleric',
		type: 				'creature',
		subtypes: 			['human','cleric'],
		color: 				['colorless'],
		theme: 				[],
		needs_theme: 		['subtype_cleric','resurrect_ability','ally_creature_death_proc_ability'],
		craft_theme: 		[],
		pick_chance: 		1,
		time: 				1,
		image: 				'cards/fire_cleric.jpg',
		image_position: 	'top',
		power: 				1,
		armor: 				0,
		health: 			5,
		abilities: 			{strike: 1, burning_deaths: 1},
		hero_version: 			{
			theme: 				['ally_creature_death_proc_ability','resurrect_ability','summon_creature_ability','burn_ability'],
			not_theme: 			['type_add_card_to_deck_ability','subtype_fungus','subtype_insect','hasten_ability','movement_ability','empower_hero_ability','damaging_hero','echo_ability','fragile_ability','subtype_villager','subtype_warrior','subtype_witch','doom_ability','poison_ability','curse_ability'],
			power: 				1,
			armor: 				0,
			health: 			40,
			abilities: 			{strike_unit: 1, burning_deaths: 2},
		},
		quote: '\"You may kill us, but you will burn.\"',
	},
	fire_droid:{
		name: 				'fire droid',
		type: 				'structure',
		subtypes: 			['automaton'],
		color: 				['colorless'],
		theme: 				[],
		not_theme: 			['type_creature'],
		needs_theme: 		[],
		craft_theme: 		[],
		pick_chance: 		1,
		time: 				1,
		image: 				'cards/fire_droid.jpg',
		image_position: 	'top',
		power: 				1,
		armor: 				0,
		health: 			4,
		abilities: 			{strike: 1, ignites: 1},
		hero_version: 			{
			theme: 				['subtype_automaton','burn_ability','repairing_ability'],
			not_theme: 			['subtype_plant','curse_ability','doom_ability','poison_ability','subtype_animal','subtype_undead','subtype_fungus','sacrifice_ally_ability','damaging_hero','subtype_rogue','subtype_warrior'],
			power: 				2,
			armor: 				0,
			health: 			40,
			abilities: 			{strike_unit: 1, ignites: 1},
		},
		quote: '\"Built by Lucia to light the hearth. When the war started, people found other uses for them.\"',
	},
	fire_mage:{
		name: 				'fire mage',
		type: 				'creature',
		subtypes: 			['human','mage'],
		color: 				['colorless'],
		theme: 				[],
		craft_theme: 		[],
		pick_chance: 		1,
		time: 				1,
		image: 				'cards/fire_mage.jpg',
		image_position: 	'top',
		power: 				false,
		armor: 				0,
		health: 			5,
		abilities: 			{burn: 1, conflagrate: 1, resist_fire: 1},
		hero_version: 			{
			theme: 				['burn_ability'],
			not_theme: 			['empower_hero_ability','empower_ally_ability','poison_ability','sacrifice_ally_ability'],
			power: 				false,
			armor: 				0,
			health: 			40,
			abilities: 			{burn: 1, conflagrate: 1, resist_fire: 1},
		},
		quote: '\"She can control the fire.\"',
	},
	fire_pit:{
		name: 				'fire pit',
		type: 				'structure',
		subtypes: 			['wall'],
		color: 				['colorless'],
		theme: 				[],
		craft_theme: 		[],
		pick_chance: 		1,
		time: 				1,
		image: 				'cards/fire_pit.jpg',
		power: 				false,
		armor: 				0,
		health: 			5,
		abilities: 			{burning_aura: 1, resist_fire: 1},
		hero_version: 			{
			theme: 				['burn_ability','repairing_ability'],
			not_theme: 			['empower_hero_ability','damaging_hero','sacrifice_ally_ability','subtype_undead','subtype_animal'],
			power: 				false,
			armor: 				0,
			health: 			40,
			abilities: 			{burning_aura: 2, resist_fire: 1},
		},
		quote: '\"Come warm yourself.\"',
	},
	fire_rune:{
		name: 				'fire rune',
		type: 				'artifact',
		subtypes: 			['rune'],
		color: 				['colorless'],
		theme: 				['aoe','receive_damage_proc_ability'],
		not_theme: 			[],
		craft_theme: 		[],
		pick_chance: 		1,
		time: 				1,
		image: 				'cards/fire_rune.jpg',
		power: 				false,
		armor: 				0,
		health: 			false,
		abilities: 			{final_burn_all: 2, fragile: 100},
		quote: '\"Come and join the fire!\"',
	},
	fire_smith:{
		name: 				'fire smith',
		type: 				'creature',
		subtypes: 			['human','mage','villager'],
		color: 				['colorless'],
		theme: 				[],
		craft_theme: 		[],
		pick_chance: 		1,
		time: 				1,
		image: 				'cards/fire_smith.jpg',
		image_position: 	'top',
		power: 				2,
		armor: 				0,
		health: 			5,
		abilities: 			{strike: 1, burn: 2, burn_ally: 1, empower_ally: 4},
		hero_version: 			{
			theme: 				['burn_ability'],
			not_theme: 			['subtype_mage','subtype_cleric','type_structure','no_power_creature','fortify_ability','subtype_undead','retreat_ability','damaging_hero','curse_ability','subtype_tactic','one_health_creature'],
			power: 				2,
			armor: 				0,
			health: 			40,
			abilities: 			{strike_unit: 1, burn: 1, burn_ally: 1, empower_ally: 4},
		},
		quote: '\"He forges the fire into a weapon.\"',
	},
	fire_witch:{
		name: 				'fire witch',
		type: 				'creature',
		subtypes: 			['human','witch'],
		color: 				['colorless'],
		theme: 				[],
		craft_theme: 		[],
		pick_chance: 		1,
		time: 				1,
		image: 				'cards/fire_witch.jpg',
		power: 				1,
		armor: 				0,
		health: 			5,
		abilities: 			{curse: 1, strike: 1, burn: 1},
		hero_version: 			{
			theme: 				['curse_ability','burn_ability'],
			not_theme: 			['subtype_warrior','subtype_villager','type_structure','subtype_rogue','subtype_archer','damaging_hero','poison_ability','empower_hero_ability','subtype_tactic','fragile_ability','one_health_creature'],
			power: 				1,
			armor: 				0,
			health: 			40,
			abilities: 			{curse: 1, strike_unit: 1, burn: 1},
		},
		quote: '\"She uses dark fire.\"',
	},
	flame_archer:{
		name: 				'flame archer',
		type: 				'creature',
		subtypes: 			['human','archer'],
		color: 				['colorless'],
		theme: 				[],
		craft_theme: 		[],
		pick_chance: 		1,
		time: 				1,
		image: 				'cards/flame_archer.jpg',
		image_position: 	'top',
		power: 				1,
		armor: 				0,
		health: 			5,
		abilities: 			{shoot: 1, ignites: 2},
		hero_version: 			{
			theme: 				['subtype_archer','burn_ability'],
			not_theme: 			['subtype_witch','subtype_mage','subtype_rogue','damaging_hero','empower_hero_ability','poison_ability','curse_ability','subtype_tactic','doom_ability','ally_hero_damaged_proc_ability','sacrifice_ally_ability'],
			power: 				1,
			armor: 				0,
			health: 			40,
			abilities: 			{shoot_unit: 1, ignites: 2},
		},
		quote: '\"Set aflame your arrows!\"',
	},
	flame_child:{
		name: 				'flame child',
		type: 				'creature',
		subtypes: 			['human','mage'],
		color: 				['colorless'],
		pick_chance: 		1,
		time: 				1,
		image: 				'cards/flame_child.jpg',
		image_position: 	'top',
		power: 				1,
		armor: 				0,
		health: 			5,
		abilities: 			{flame_strike: 1, fire_bolt: 1, resist_fire: 1},
		hero_version: 			{
			theme: 				['fire_ability','subtype_mage'],
			power: 				1,
			armor: 				0,
			health: 			50,
			abilities: 			{flame_strike_hv: 1, fire_bolt: 1, resist_fire: 1},
		},
		quote: '\"She was born from fire.\"'
	},
	flame_dagger:{
		name: 				'flame dagger',
		type: 				'artifact',
		subtypes: 			['gear'],
		color: 				['colorless'],
		theme: 				['damaging_hero','ignite_ability'],
		not_theme: 			[],
		craft_theme: 		[],
		pick_chance: 		1,
		time: 				1,
		image: 				'cards/flame_dagger.jpg',
		power: 				false,
		armor: 				0,
		health: 			false,
		abilities: 			{igniting_hero: 6},
		quote: '\"It can be used to light a fire or stab a foe.\"',
		max_in_deck: 		2,
	},
	flame_rogue:{
		name: 				'flame rogue',
		type: 				'creature',
		subtypes: 			['human','rogue'],
		color: 				['colorless'],
		theme: 				[],
		craft_theme: 		[],
		pick_chance: 		1,
		time: 				1,
		image: 				'cards/flame_rogue.jpg',
		image_position: 	'top',
		power: 				1,
		armor: 				0,
		health: 			4,
		abilities: 			{strike: 1, ignites: 1, evade: 3},
		hero_version: 			{
			theme: 				['subtype_rogue','burn_ability'],
			not_theme: 			['subtype_witch','subtype_mage','subtype_warrior','damaging_hero','poison_ability','type_structure','ally_hero_damaged_proc_ability','curse_ability','subtype_tactic','subtype_animal','doom_ability','sacrifice_ally_ability'],
			power: 				2,
			armor: 				0,
			health: 			40,
			abilities: 			{strike_unit: 1, ignites: 1, evade: 3},
		},
		quote: '\"Quick hot strikes.\"',
	},
	flame_warrior:{
		name: 				'flame warrior',
		type: 				'creature',
		subtypes: 			['human','warrior'],
		color: 				['colorless'],
		theme: 				[],
		craft_theme: 		[],
		pick_chance: 		1,
		time: 				1,
		image: 				'cards/flame_warrior.jpg',
		image_position: 	'top',
		power: 				3,
		armor: 				0,
		health: 			6,
		abilities: 			{strike: 1, ignites: 2, flaming_kills: 1},
		hero_version: 			{
			theme: 				['burn_ability','subtype_warrior','empower_hero_ability'],
			not_theme: 			['fragile_ability','subtype_witch','subtype_mage','subtype_rogue','damaging_hero','poison_ability','type_structure','subtype_villager','fortify_ability','movement_ability','curse_ability','subtype_tactic','subtype_animal','subtype_ritual','sacrifice_ally_ability'],
			power: 				2,
			armor: 				0,
			health: 			40,
			abilities: 			{strike_unit: 1, ignites: 1, flaming_kills: 1},
		},
		quote: '\"Which hurts more, the blade or the flame?\"',
	},
	flaming_sword:{
		name: 				'flaming sword',
		type: 				'artifact',
		subtypes: 			['gear'],
		color: 				['colorless'],
		theme: 				['empower_hero_ability','damaging_hero','subtype_warrior','ignite_ability'],
		not_theme: 			[],
		craft_theme: 		[],
		pick_chance: 		1,
		time: 				1,
		image: 				'cards/flaming_sword.jpg',
		power: 				false,
		armor: 				0,
		health: 			false,
		abilities: 			{empower_hero: 1, igniting_hero: 5},
		quote: '\"Strike the enemy and set them ablaze!\"',
		max_in_deck: 		2,
	},
	flock_of_gulls:{
		name: 				'flock of gulls',
		type: 				'spell',
		subtypes: 			['animal','bird'],
		color: 				['colorless'],
		theme: 				['subtype_carnivore','aoe'],
		craft_theme: 		[],
		pick_chance: 		1,
		time: 				1,
		image: 				'cards/flock_of_gulls.jpg',
		power: 				false,
		armor: 				0,
		health: 			false,
		abilities: 			{flurry: 7, retreat_on_kill: 1, minimum_enemies: 1},
		quote: '\"Mine!\"',
	},
	forced_march:{
		name: 				'forced march',
		type: 				'spell',
		subtypes: 			['tactic'],
		color: 				['colorless'],
		theme: 				['receive_damage_proc_ability','aoe','ally_takes_damage_proc_ability'],
		not_theme: 			['type_structure','subtype_automaton','resurrect_ability'],
		craft_theme: 		[],
		pick_chance: 		1,
		time: 				1,
		image: 				'cards/forced_march.jpg',
		image_position: 	'top right',
		power: 				false,
		armor: 				0,
		health: 			false,
		abilities: 			{backlash_all: 3, righthand: 1, minimum_allies: 3},
		quote: '\"Now march!\"',
		max_in_deck: 1,
	},
	forest_witch:{
		name: 				'forest witch',
		type: 				'creature',
		subtypes: 			['human','witch'],
		color: 				['colorless'],
		theme: 				[],
		craft_theme: 		[],
		pick_chance: 		1,
		time: 				1,
		image: 				'cards/forest_witch.jpg',
		image_position: 	'top',
		power: 				1,
		armor: 				0,
		health: 			5,
		abilities: 			{curse: 1, strike: 1, cleanse: 1},
		hero_version: 			{
			theme: 				['subtype_witch','cleanse_ally_ability'],
			not_theme: 			['subtype_cleric','subtype_villager'],
			power: 				1,
			armor: 				0,
			health: 			40,
			abilities: 			{curse: 1, strike_unit: 1, cleanse: 1},
		},
		quote: '\"She must come from a dark forest.\"',
	},
	forge_tools:{
		name: 				'forge tools',
		type: 				'artifact',
		subtypes: 			['tool'],
		color: 				['colorless'],
		theme: 				['subtype_warrior'],
		needs_theme: 		[],
		not_theme: 			[],
		craft_theme: 		[],
		pick_chance: 		1,
		time: 				1,
		image: 				'cards/forge_tools.jpg',
		power: 				false,
		armor: 				0,
		health: 			false,
		abilities: 			{empower_ally: 5},
		quote: '\"Time to forge some weapons.\"',
	},
	fortification:{
		name: 				'fortification',
		type: 				'spell',
		subtypes: 			['tactic'],
		color: 				['colorless'],
		theme: 				['type_structure'],
		craft_theme: 		[],
		pick_chance: 		1,
		time: 				1,
		image: 				'cards/fortification.jpg',
		power: 				false,
		armor: 				0,
		health: 			false,
		abilities: 			{build_wall: 1, echo: 1},
		quote: '\"They are coming. But our walls will keep them out!\" - Theodull, the ancient king',
	},
	foul_imp:{
		name: 				'foul imp',
		type: 				'creature',
		subtypes: 			['daemon','imp'],
		color: 				['colorless'],
		theme: 				[],
		needs_theme: 		[],
		not_theme: 			['sacrifice_ally_ability','on_play_proc_ability'],
		craft_theme: 		[],
		pick_chance: 		1,
		time: 				1,
		image: 				'cards/foul_imp.jpg',
		power: 				2,
		armor: 				0,
		health: 			2,
		abilities: 			{strike: 1, pay_life_on_play: 3, flying: 5},
		hero_version: 			{
			theme: 				['heal_hero_ability','heal_hero_ability','subtype_daemon','flying_ability','own_death_proc_ability','ally_creature_death_proc_ability'],
			not_theme: 			['type_structure','sacrifice_ally_ability','grant_stealth_ability','ally_hero_damaged_proc_ability','one_health_creature','subtype_undead','subtype_arcane','add_creature_card_to_deck_ability'],
			power: 				3,
			armor: 				0,
			health: 			40,
			abilities: 			{strike_unit: 1, reap_ally: 1, flying: 5},
		},
		quote: '\"You will pay the price...\"',
	},
	fox:{
		name: 				'fox',
		type: 				'creature',
		subtypes: 			['animal','carnivore'],
		color: 				['colorless'],
		theme: 				[],
		craft_theme: 		[],
		pick_chance: 		1,
		time: 				1,
		image: 				'cards/fox.jpg',
		image_position: 	'top right',
		power: 				2,
		armor: 				0,
		health: 			2,
		abilities: 			{seek_enemy: 1, strike: 1, coward: 1},
		hero_version: 			{
			theme: 				['movement_ability','subtype_carnivore','empower_hero_ability','evading_hero'],
			not_theme: 			['subtype_human','burn_ability','subtype_undead','subtype_fungus','charge_ability','type_structure'],
			power: 				1,
			armor: 				0,
			health: 			40,
			abilities: 			{strike_unit: 1, feast: 1, evade: 5},
		},
		quote: '\"It will go for your chickens.\"',
	},
	freya:{
		name: 				'freya',
		type: 				'creature',
		subtypes: 			['cleric'],
		color: 				['colorless'],
		theme: 				[],
		not_theme: 			[],
		craft_theme: 		[],
		pick_chance: 		1,
		time: 				1,
		image: 				'cards/freya.jpg',
		power: 				4,
		armor: 				0,
		health: 			12,
		abilities: 			{strike: 1, nurture: 3, heal: 2, flying: 1},
		hero_version: 			{
			theme: 				['one_health_creature','bolster_ally_ability'],
			not_theme: 			['subtype_undead','retreat_ability'],
			power: 				1,
			armor: 				0,
			health: 			40,
			abilities: 			{strike_unit: 1, nurture: 1, heal: 1, flying: 1},
		},
		quote: '\"She cares for all.\"',
		unique: true,
	},
	fungal_breeder:{
		name: 				'fungal breeder',
		type: 				'creature',
		subtypes: 			['fungus'],
		color: 				['colorless'],
		theme: 				[],
		craft_theme: 		[],
		pick_chance: 		1,
		time: 				1,
		image: 				'cards/fungal_breeder.jpg',
		power: 				1,
		armor: 				0,
		health: 			5,
		abilities: 			{strike: 1, spawn_sporeling: 5},
		hero_version: 			{
			theme: 				['ally_unit_card_played_proc_ability','ally_creature_death_proc_ability','subtype_fungus','sacrifice_ally_ability'],
			not_theme: 			['subtype_undead','subtype_animal','curse_ability','poison_ability','empower_ally_ability','projectile_ability','fear_ability','cleanse_ally_ability','fortify_ability','subtype_insect'],
			power: 				1,
			armor: 				0,
			health: 			40,
			abilities: 			{strike_unit: 1, spawn_sporeling: 5},
		},
		quote: '\"Kill it before it spreads!\"',
	},
	fungal_charger:{
		name: 				'fungal charger',
		type: 				'creature',
		subtypes: 			['fungus'],
		color: 				['colorless'],
		theme: 				[],
		craft_theme: 		[],
		pick_chance: 		1,
		time: 				1,
		image: 				'cards/fungal_charger.jpg',
		power: 				1,
		armor: 				0,
		health: 			1,
		abilities: 			{charge: 1, strike: 1, spawn_sporeling: 2},
		hero_version: 			{
			theme: 				['ally_unit_card_played_proc_ability','movement_ability','subtype_fungus'],
			not_theme: 			['subtype_rogue','subtype_undead','subtype_animal','curse_ability','poison_ability','projectile_ability','fear_ability','cleanse_ally_ability','fortify_ability','subtype_insect'],
			power: 				1,
			armor: 				0,
			health: 			40,
			abilities: 			{strike_unit: 1, spawn_sporeling: 2, ally_charges: 1},
		},
		quote: '\"Look at it run!\"',
	},
	fungal_generator:{
		name: 				'fungal generator',
		type: 				'artifact',
		subtypes: 			['fungus'],
		color: 				['colorless'],
		theme: 				[],
		needs_theme: 		[],
		not_theme: 			[],
		craft_theme: 		[],
		pick_chance: 		1,
		time: 				1,
		image: 				'cards/fungal_generator.jpg',
		power: 				false,
		armor: 				0,
		health: 			false,
		abilities: 			{spawn_sporeling: 3},
		quote: '\"A marvellous piece of technology!\"',
	},
	fungal_gnasher:{
		name: 				'fungal gnasher',
		type: 				'creature',
		subtypes: 			['fungus'],
		color: 				['colorless'],
		theme: 				[],
		not_theme: 			['subtype_undead'],
		craft_theme: 		[],
		pick_chance: 		1,
		time: 				1,
		image: 				'cards/fungal_gnasher.jpg',
		image_position: 	'right',
		power: 				3,
		armor: 				0,
		health: 			8,
		abilities: 			{consume_creature: 1, strike: 1, spawn_sporeling: 2},
		hero_version: 			{
			theme: 				['ally_unit_card_played_proc_ability','ally_creature_death_proc_ability','subtype_fungus'],
			not_theme: 			['subtype_undead','subtype_animal','one_health_creature'],
			power: 				2,
			armor: 				0,
			health: 			40,
			abilities: 			{consume_creature_hv: 1, strike_unit: 1, spawn_sporeling: 2},
		},
		quote: '\"Those things eat eachother!\"',
	},
	fungal_guardian:{
		name: 				'fungal guardian',
		type: 				'creature',
		subtypes: 			['fungus'],
		color: 				['colorless'],
		theme: 				[],
		craft_theme: 		[],
		pick_chance: 		1,
		time: 				1,
		image: 				'cards/fungal_guardian.jpg',
		power: 				2,
		armor: 				0,
		health: 			6,
		abilities: 			{guard: 1, strike: 1, spawn_sporeling: 3},
		hero_version: 			{
			theme: 				['ally_unit_card_played_proc_ability','movement_ability','subtype_fungus'],
			not_theme: 			['subtype_rogue','subtype_undead','subtype_animal','curse_ability','poison_ability','projectile_ability','fear_ability','cleanse_ally_ability','fortify_ability','subtype_insect'],
			power: 				1,
			armor: 				0,
			health: 			40,
			abilities: 			{strike_unit: 1, spawn_sporeling: 3, allies_guard: 1},
		},
		quote: '\"It will protect the shrooms.\"',
	},
	fungal_wall:{
		name: 				'fungal wall',
		type: 				'structure',
		subtypes: 			['wall','fungus'],
		color: 				['colorless'],
		theme: 				[],
		craft_theme: 		[],
		pick_chance: 		1,
		time: 				1,
		image: 				'cards/fungal_wall.jpg',
		power: 				false,
		armor: 				0,
		health: 			6,
		abilities: 			{fungal_aura: 6},
		hero_version: 			{
			theme: 				['ally_unit_card_played_proc_ability','ally_creature_death_proc_ability','subtype_fungus','sacrifice_ally_ability'],
			not_theme: 			['subtype_undead','subtype_animal','curse_ability','poison_ability','empower_ally_ability','projectile_ability','fear_ability','cleanse_ally_ability','fortify_ability','subtype_insect'],
			power: 				false,
			armor: 				0,
			health: 			40,
			abilities: 			{fungal_aura: 6},
		},
		quote: '\"When the mold gets into the cracks, you can never get it out.\"',
	},
	furnace:{
		name: 				'furnace',
		type: 				'structure',
		subtypes: 			['wall'],
		color: 				['colorless'],
		theme: 				[],
		not_theme: 			['type_structure'],
		craft_theme: 		[],
		pick_chance: 		1,
		time: 				1,
		image: 				'cards/furnace.jpg',
		image_position: 	'right',
		power: 				false,
		armor: 				0,
		health: 			7,
		abilities: 			{burn: 1, empower_ally: 5},
		hero_version: 			{
			theme: 				['burn_ability','heal_hero_ability'],
			not_theme: 			['empower_hero_ability','damaging_hero','subtype_witch','sacrifice_ally_ability','subtype_undead','subtype_animal','type_structure'],
			power: 				false,
			armor: 				0,
			health: 			40,
			abilities: 			{burn: 2, empower_ally: 5},
		},
		quote: '\"Careful! Hot!\"',
	},
	gargoyle:{
		name: 				'gargoyle',
		type: 				'creature',
		subtypes: 			['daemon'],
		color: 				['colorless'],
		theme: 				[],
		craft_theme: 		[],
		pick_chance: 		1,
		time: 				1,
		image: 				'cards/gargoyle.jpg',
		image_position: 	'top left',
		power: 				1,
		armor: 				0,
		health: 			4,
		abilities: 			{strike: 1, flying: 5, guard: 1},
		hero_version: 			{
			theme: 				['buff_hero_ability','flying_ability'],
			not_theme: 			['subtype_potion','ally_hero_damaged_proc_ability','resurrect_ability','grant_flying_ability'],
			power: 				2,
			armor: 				0,
			health: 			40,
			abilities: 			{strike_unit: 1, flying: 5, allies_guard: 1},
		},
		quote: '\"It comes alive when enemies draw near.\"',
	},
	ghost:{
		name: 				'ghost',
		type: 				'creature',
		subtypes: 			['undead'],
		color: 				['colorless'],
		theme: 				[],
		craft_theme: 		[],
		pick_chance: 		0,
		time: 				1,
		image: 				'cards/ghost.jpg',
		image_position: 	'top',
		power: 				false,
		armor: 				0,
		health: 			1,
		abilities: 			{fearful_aura: 1, undead: 1},
		quote: '\"Boo!\"',
	},
	ghost_caller:{
		name: 				'ghost caller',
		type: 				'creature',
		subtypes: 			['human','witch'],
		color: 				['colorless'],
		theme: 				['ally_creature_death_proc_ability','aoe','subtype_undead','fear_ability'],
		not_theme: 			['add_creature_card_to_deck_ability'],
		craft_theme: 		[],
		pick_chance: 		1,
		time: 				1,
		image: 				'cards/ghost_caller.jpg',
		image_position: 	'top',
		power: 				1,
		armor: 				0,
		health: 			5,
		abilities: 			{strike: 1, bring_ghost: 2},
		hero_version: 			{
			theme: 				['ally_creature_death_proc_ability','move_enemy_to_hand_ability','own_death_proc_ability','sacrifice_ally_ability','subtype_undead'],
			not_theme: 			['resurrect_ability','fragile_ability'],
			power: 				1,
			armor: 				0,
			health: 			40,
			abilities: 			{strike_unit: 1, summon_ghost_hv: 5},
		},
		quote: '\"They are here.\"',
	},
	gazelle:{
		name: 				'gazelle',
		type: 				'creature',
		subtypes: 			['animal','hoofed'],
		color: 				['colorless'],
		theme: 				[],
		craft_theme: 		[],
		pick_chance: 		1,
		time: 				1,
		image: 				'cards/gazelle.jpg',
		image_position: 	'top',
		power: 				1,
		armor: 				0,
		health: 			4,
		abilities: 			{strike: 1, run_away: 1, evade: 3},
		hero_version: 			{
			theme: 				['subtype_hoofed','movement_ability','kill_proc_ability','on_play_proc_ability'],
			not_theme: 			['subtype_human','subtype_undead','destroy_ability','poison_ability','burn_ability','doom_ability','one_health_creature','fear_ability','type_add_card_to_deck_ability'],
			power: 				1,
			armor: 				0,
			health: 			40,
			abilities: 			{strike_unit: 1, unsummon_ally: 1, ally_runs_away: 1, evade: 3},
		},
		quote: '\"Skittish and very fast.\"',
	},
	giant_growth:{
		name: 				'giant growth',
		type: 				'spell',
		subtypes: 			['ritual'],
		color: 				['colorless'],
		theme: 				['aoe','subtype_rat'],
		not_theme: 			['subtype_mage'],
		craft_theme: 		[],
		pick_chance: 		1,
		time: 				1,
		image: 				'cards/giant_growth.jpg',
		image_position: 	'top right',
		power: 				false,
		armor: 				0,
		health: 			false,
		abilities: 			{enlarge_creature: 3, righthand: 1},
		quote: '\"Normally, I am not afraid of that, but now I am.\"',
		max_in_deck: 		1,
	},
	giant_snail:{
		name: 				'giant snail',
		type: 				'creature',
		subtypes: 			['animal','gastropod'],
		color: 				['colorless'],
		theme: 				[],
		not_theme: 			[],
		craft_theme: 		[],
		pick_chance: 		1,
		time: 				1,
		image: 				'cards/giant_snail.jpg',
		image_position: 	'right',
		power: 				2,
		armor: 				0,
		health: 			6,
		abilities: 			{strike: 1, plated: 1, trap: 10},
		hero_version: 			{
			theme: 				['stun_ability','run_away_ability','heal_hero_ability'],
			not_theme: 			['subtype_warrior','evade_ability','poison_ability'],
			power: 				1,
			armor: 				0,
			health: 			40,
			abilities: 			{strike_unit: 1, plated: 1, trap: 3},
		},
		quote: '\"An entire village crushed by a what?\"',
	},
	golem:{
		name: 				'golem',
		type: 				'structure',
		subtypes: 			['automaton','arcane'],
		color: 				['colorless'],
		theme: 				[],
		not_theme: 			[],
		needs_theme: 		[],
		craft_theme: 		[],
		pick_chance: 		1,
		time: 				1,
		image: 				'cards/golem.jpg',
		image_position: 	'top',
		power: 				2,
		armor: 				0,
		health: 			6,
		abilities: 			{strike: 1},
		hero_version: 			{
			theme: 				['structure_death_proc_ability','repairing_ability','type_structure','subtype_arcane'],
			not_theme: 			['subtype_plant','curse_ability','doom_ability','empower_ally_ability','subtype_wall','summon_creature_ability','reclaim_ability'],
			power: 				3,
			armor: 				0,
			health: 			40,
			abilities: 			{strike_unit: 1},
		},
		quote: '\"You need an army? I have a spell for that.\"',
	},
	grand_healing_potion:{
		name: 				'grand healing potion',
		type: 				'artifact',
		subtypes: 			['potion'],
		color: 				['colorless'],
		theme: 				['artifact_death_proc_ability'],
		needs_theme: 		['artifact_death_proc_ability'],
		not_theme: 			[],
		craft_theme: 		[],
		pick_chance: 		1,
		time: 				1,
		image: 				'cards/grand_healing_potion.jpg',
		power: 				false,
		armor: 				0,
		health: 			false,
		abilities: 			{restore: 3, limited_uses: 3},
		quote: '\"Hold on to it. It will save your life!\"',
		max_in_deck: 		1,
	},
	grave_bug:{
		name: 				'grave bug',
		type: 				'creature',
		subtypes: 			['animal','insect'],
		color: 				['colorless'],
		theme: 				['grave_power'],
		needs_theme: 		[],
		craft_theme: 		[],
		pick_chance: 		1,
		time: 				1,
		image: 				'cards/grave_bug.jpg',
		power: 				1,
		armor: 				0,
		health: 			1,
		abilities: 			{grave_power: 5, strike: 1, flying: 5},
		hero_version: 			{
			theme: 				['subtype_insect','add_creature_card_to_deck_ability','buff_hero_ability','grave_power','random_debuffs','evading_hero'],
			not_theme: 			['subtype_villager','subtype_witch','subtype_warrior','grant_stealth_ability','retreat_ability','ally_hero_damaged_proc_ability','enemy_damaged_by_hero_proc_ability'],
			power: 				2,
			armor: 				0,
			health: 			40,
			abilities: 			{grave_power: 5, strike_unit: 1, flying: 5},
		},
		quote: '\"It might be small, but it feasts on the dead.\"',
	},
	gravedigger:{
		name: 				'gravedigger',
		type: 				'creature',
		subtypes: 			['human','villager'],
		color: 				['colorless'],
		theme: 				['grave_power','reclaim_ability'],
		needs_theme: 		['grave_power','reclaim_ability','draw_cards_ability','add_creature_card_to_grave_ability'],
		craft_theme: 		[],
		pick_chance: 		1,
		time: 				1,
		image: 				'cards/gravedigger.jpg',
		image_position: 	'top left',
		power: 				1,
		armor: 				0,
		health: 			5,
		abilities: 			{strike: 1, dig_grave: 10},
		hero_version: 			{
			theme: 				['add_creature_card_to_deck_ability','heal_hero_ability','grave_power','reclaim_ability','draw_cards_ability'],
			power: 				2,
			armor: 				0,
			health: 			40,
			abilities: 			{strike_unit: 1, dig_grave: 7},
		},
		quote: '\"It\'s dirty work, but someone has to do it.\"',
	},
	graverobber:{
		name: 				'graverobber',
		type: 				'creature',
		subtypes: 			['human','rogue'],
		color: 				['colorless'],
		theme: 				['grave_power'],
		needs_theme: 		[],
		craft_theme: 		[],
		pick_chance: 		1,
		time: 				1,
		image: 				'cards/graverobber.jpg',
		image_position: 	'top',
		power: 				1,
		armor: 				0,
		health: 			5,
		abilities: 			{grave_power: 5, strike: 1, summon_fragile_artifact: 2},
		hero_version: 			{
			theme: 				['add_creature_card_to_deck_ability','heal_hero_ability','grave_power','artifact_death_proc_ability'],
			not_theme: 			['type_artifact'],
			power: 				1,
			armor: 				0,
			health: 			40,
			abilities: 			{grave_power: 5, strike_unit: 1, summon_fragile_artifact: 2},
		},
		quote: '\"It\'s dirty work, but it can be very rewarding.\"',
	},
	griffin:{
		name: 				'griffin',
		type: 				'creature',
		subtypes: 			['animal','bird','carnivore'],
		color: 				['colorless'],
		theme: 				[],
		craft_theme: 		[],
		pick_chance: 		1,
		time: 				1,
		image: 				'cards/griffin.jpg',
		image_position: 	'left',
		power: 				4,
		armor: 				0,
		health: 			8,
		abilities: 			{empower_animal: 10, strike: 1, precision: 1, flying: 5},
		hero_version: 			{
			theme: 				['subtype_carnivore','flying_ability'],
			not_theme: 			['subtype_human','subtype_undead','subtype_fungus','subtype_giant','thorns_ability'],
			power: 				2,
			armor: 				0,
			health: 			40,
			abilities: 			{empower_animal: 2, strike_unit: 1, precision: 1, flying: 5},
		},
		quote: '\"The king of the animals.\"',
	},
	guard:{
		name: 				'guard',
		type: 				'creature',
		subtypes: 			['human','warrior'],
		color: 				['colorless'],
		theme: 				[],
		craft_theme: 		[],
		pick_chance: 		1,
		time: 				1,
		image: 				'cards/guard.jpg',
		power: 				1,
		armor: 				0,
		health: 			5,
		abilities: 			{strike: 1, guard: 1},
		hero_version: 			{
			theme: 				['receive_damage_proc_ability','ally_takes_damage_proc_ability'],
			not_theme: 			['ally_hero_damaged_proc_ability','type_structure','subtype_rogue','one_health_creature','run_away_ability','subtype_witch','grant_stealth_ability','grant_flying_ability'],
			power: 				2,
			armor: 				0,
			health: 			40,
			abilities: 			{strike_unit: 1, allies_guard: 1},
		},
		quote: '\"We will defend our hero.\"',
	},
	guard_dog:{
		name: 				'guard dog',
		type: 				'creature',
		subtypes: 			['animal','carnivore'],
		color: 				['colorless'],
		theme: 				[],
		craft_theme: 		[],
		pick_chance: 		1,
		time: 				1,
		image: 				'cards/guard_dog.jpg',
		power: 				1,
		armor: 				0,
		health: 			4,
		abilities: 			{empower_opposed: 1, strike: 1, guard: 1},
		hero_version: 			{
			theme: 				['subtype_carnivore','movement_ability','kill_proc_ability','on_play_proc_ability'],
			not_theme: 			['subtype_human','subtype_undead','destroy_ability','poison_ability','burn_ability','doom_ability','no_power_creature','fear_ability','type_add_card_to_deck_ability','guard_ability'],
			power: 				2,
			armor: 				0,
			health: 			40,
			abilities: 			{strike_unit: 1, empower_opposed: 1, allies_guard: 1},
		},
		quote: '\"It will defend your home.\"',
	},
	hammer:{
		name: 				'hammer',
		type: 				'artifact',
		subtypes: 			['tool'],
		color: 				['colorless'],
		theme: 				['type_structure'],
		needs_theme: 		['repairing_ability'],
		not_theme: 			['subtype_plant'],
		craft_theme: 		[],
		pick_chance: 		1,
		time: 				1,
		image: 				'cards/hammer.jpg',
		power: 				false,
		armor: 				0,
		health: 			false,
		abilities: 			{repair: 1},
		quote: '\"A usefull tool.\"',
		max_in_deck: 		4,
	},
	haunted_house:{
		name: 				'haunted house',
		type: 				'structure',
		subtypes: 			['wall'],
		color: 				['colorless'],
		theme: 				[],
		craft_theme: 		[],
		pick_chance: 		1,
		time: 				1,
		image: 				'cards/haunted_house.jpg',
		power: 				false,
		armor: 				0,
		health: 			5,
		abilities: 			{trap: 5, summon_ghost_hv: 3},
		hero_version: 			{
			theme: 				['repairing_ability','stun_ability','ally_creature_death_proc_ability'],
			not_theme: 			['empower_hero_ability','damaging_hero','subtype_fungus','subtype_plant','ally_hero_damaged_proc_ability','fear_ability'],
			power: 				false,
			armor: 				0,
			health: 			40,
			abilities: 			{trap: 4, summon_ghost_hv: 3},
		},
		quote: '\"Do not enter.\"',
	},
	haunted_villager:{
		name: 				'haunted villager',
		type: 				'creature',
		subtypes: 			['human','villager'],
		color: 				['colorless'],
		theme: 				[],
		craft_theme: 		[],
		pick_chance: 		1,
		time: 				1,
		image: 				'cards/haunted_villager.jpg',
		image_position: 	'top',
		power: 				1,
		armor: 				0,
		health: 			5,
		abilities: 			{strike: 1, release_ghost: 1},
		hero_version: 			{
			theme: 				['subtype_villager','own_death_proc_ability'],
			not_theme: 			['resurrect_ability','fragile_ability','poison_ability','burn_ability'],
			power: 				2,
			armor: 				0,
			health: 			40,
			abilities: 			{strike_unit: 1, summon_ghost_hv: 3},
		},
		quote: '\"Do you ever get the feeling you are being watched?"',
	},
	hasty_research:{
		name: 				'hasty research',
		type: 				'spell',
		subtypes: 			['tactic'],
		color: 				['colorless'],
		theme: 				[],
		not_theme: 			['ally_unit_card_played_proc_ability'],
		craft_theme: 		[],
		pick_chance: 		1,
		time: 				1,
		image: 				'cards/hasty_research.jpg',
		image_position: 	'top',
		power: 				false,
		armor: 				0,
		health: 			false,
		abilities: 			{bring_spell: 3, quick_draws: 1},
		quote: '\"Is this what you needed, sir?\"',
	},
	healer:{
		name: 				'healer',
		type: 				'creature',
		subtypes: 			['human','cleric'],
		color: 				['colorless'],
		theme: 				[],
		craft_theme: 		[],
		pick_chance: 		1,
		time: 				1,
		image: 				'cards/healer.jpg',
		image_position: 	'top',
		power: 				1,
		armor: 				0,
		health: 			4,
		abilities: 			{strike: 1, heal: 1},
		hero_version: 			{
			theme: 				['subtype_cleric','active_healing_ability'],
			not_theme: 			['type_structure'],
			power: 				2,
			armor: 				0,
			health: 			40,
			abilities: 			{strike_unit: 1, heal: 1},
		},
		quote: '\"She may not be able to cure diseases, but she can stich up your wounds.\"',
	},
	healing_potion:{
		name: 				'healing potion',
		type: 				'artifact',
		subtypes: 			['potion'],
		color: 				['colorless'],
		theme: 				[],
		needs_theme: 		['heal_hero_ability'],
		not_theme: 			[],
		craft_theme: 		[],
		pick_chance: 		1,
		time: 				1,
		image: 				'cards/healing_potion.jpg',
		power: 				false,
		armor: 				0,
		health: 			false,
		abilities: 			{restore: 1, limited_uses: 1},
		quote: '\"Drink when in need.\"',
		max_in_deck: 		2,
	},
	heckler:{
		name: 				'heckler',
		type: 				'creature',
		subtypes: 			['human','villager'],
		color: 				['colorless'],
		theme: 				[],
		craft_theme: 		[],
		pick_chance: 		1,
		time: 				1,
		image: 				'cards/heckler.jpg',
		image_position: 	'top left',
		power: 				1,
		armor: 				0,
		health: 			4,
		abilities: 			{strike: 1, counter_spells: 2},
		hero_version: 			{
			theme: 				['subtype_villager'],
			power: 				2,
			armor: 				0,
			health: 			40,
			abilities: 			{strike_unit: 1, counter_spells: 3},
		},
		quote: '\"I\'m sorry, did I break your concentration?\"',
	},
	hedgehog:{
		name: 				'hedgehog',
		type: 				'creature',
		subtypes: 			['animal','carnivore'],
		color: 				['colorless'],
		theme: 				[],
		craft_theme: 		[],
		pick_chance: 		1,
		time: 				1,
		image: 				'cards/hedgehog.jpg',
		image_position: 	'left',
		power: 				1,
		armor: 				0,
		health: 			4,
		abilities: 			{strike: 1, thorns: 1},
		hero_version: 			{
			theme: 				['subtype_carnivore','receive_damage_proc_ability'],
			not_theme: 			['burn_ability','subtype_witch','doom_ability','type_structure','fear_ability','retreat_ability'],
			power: 				2,
			armor: 				0,
			health: 			40,
			abilities: 			{strike_unit: 1, thorns: 1},
		},
		quote: '\"Cute and prickly.\"',
	},
	herbal_bot:{
		name: 				'herbal bot',
		type: 				'structure',
		subtypes: 			['automaton','plant'],
		color: 				['colorless'],
		theme: 				[],
		not_theme: 			['type_creature'],
		needs_theme: 		[],
		craft_theme: 		[],
		pick_chance: 		1,
		time: 				1,
		image: 				'cards/herbal_bot.jpg',
		image_position: 	'top',
		power: 				2,
		armor: 				0,
		health: 			6,
		abilities: 			{strike: 1, cleanse: 1},
		hero_version: 			{
			theme: 				['subtype_automaton','cleanse_ally_ability','repairing_ability','summon_structure_ability'],
			not_theme: 			['subtype_plant','curse_ability','doom_ability','subtype_animal','subtype_undead','subtype_fungus','sacrifice_ally_ability','damaging_hero'],
			power: 				2,
			armor: 				0,
			health: 			40,
			abilities: 			{strike_unit: 1, cleanse: 1},
		},
		quote: '\"How much can a bunch of herbs hurt?\"',
	},
	herbal_droid:{
		name: 				'herbal droid',
		type: 				'structure',
		subtypes: 			['automaton','plant'],
		color: 				['colorless'],
		theme: 				[],
		not_theme: 			['type_creature'],
		needs_theme: 		[],
		craft_theme: 		[],
		pick_chance: 		1,
		time: 				1,
		image: 				'cards/herbal_droid.jpg',
		image_position: 	'top',
		power: 				1,
		armor: 				0,
		health: 			4,
		abilities: 			{strike: 1, cleanse: 1},
		hero_version: 			{
			theme: 				['subtype_automaton','cleanse_ally_ability','repairing_ability','summon_structure_ability'],
			not_theme: 			['subtype_plant','curse_ability','doom_ability','subtype_animal','subtype_undead','subtype_fungus','sacrifice_ally_ability','damaging_hero'],
			power: 				1,
			armor: 				0,
			health: 			40,
			abilities: 			{strike_unit: 1, cleanse: 2},
		},
		quote: '\"Lucia loved to experiment with different materials.\"',
	},
	herbal_glasses:{ 
		name: 				'herbal glasses',
		type: 				'artifact',
		subtypes: 			['trinket','plant'],
		color: 				['colorless'],
		theme: 				['draw_cards_ability','type_add_card_to_deck_ability'],
		needs_theme: 		['draw_cards_ability','type_add_card_to_deck_ability'],
		not_theme: 			[],
		craft_theme: 		[],
		pick_chance: 		1,
		time: 				1,
		image: 				'cards/herbal_glasses.jpg',
		power: 				false,
		armor: 				0,
		health: 			false,
		abilities: 			{discard_unplayed: 1, cleansing_discards: 1, regenerating_discards: 1},
		quote: '\"Just add it to the pile of compost.\"',
		max_in_deck: 		1,
	},
	herbal_shop:{
		name: 				'herbal shop',
		type: 				'structure',
		subtypes: 			['workshop','plant'],
		color: 				['colorless'],
		theme: 				[],
		not_theme: 			[],
		needs_theme: 		[],
		craft_theme: 		[],
		pick_chance: 		1,
		time: 				1,
		image: 				'cards/herbal_shop.jpg',
		power: 				false,
		armor: 				0,
		health: 			6,
		abilities: 			{cleanse: 1, venomous_allies: 3},
		hero_version: 			{
			theme: 				['dealt_damage_proc_ability','projectile_ability','poison_ability'],
			not_theme: 			['burn_ability','empower_any_ability','doom_ability','curse_ability','weaken_ability','break_ability','wither_ability','subtype_undead','type_structure','damaging_hero','fragile_ability','subtype_animal'],
			power: 				false,
			armor: 				0,
			health: 			40,
			abilities: 			{cleanse: 1, venomous_allies: 3},
		},
		quote: '\"They sell herbal solutions for everything.\"',
	},
	herbal_trophy:{
		name: 				'herbal trophy',
		type: 				'artifact',
		subtypes: 			['plant','trinket'],
		color: 				['colorless'],
		theme: 				['kill_proc_ability','empower_hero_ability','damaging_hero'],
		needs_theme: 		['kill_proc_ability','empower_hero_ability','subtype_warrior','damaging_hero'],
		not_theme: 			[],
		craft_theme: 		[],
		pick_chance: 		1,
		time: 				1,
		image: 				'cards/herbal_trophy.jpg',
		power: 				false,
		armor: 				0,
		health: 			false,
		abilities: 			{cleansing_kills: 1},
		quote: '\"Smells great and looks good in your trophy case.\"',
		max_in_deck: 		3,
	},
	herbs:{
		name: 				'herbs',
		type: 				'artifact',
		subtypes: 			['plant'],
		color: 				['colorless'],
		theme: 				[],
		not_theme: 			[],
		craft_theme: 		[],
		pick_chance: 		1,
		time: 				1,
		image: 				'cards/herbs.jpg',
		power: 				false,
		armor: 				0,
		health: 			false,
		abilities: 			{cleanse: 1},
		quote: '\"They have medicinal purposes.\"',
		max_in_deck: 		3,
	},
	hideout:{
		name: 				'hideout',
		type: 				'spell',
		subtypes: 			['tactic'],
		color: 				['colorless'],
		theme: 				['subtype_rogue','evade_ability'],
		not_theme: 			[],
		craft_theme: 		[],
		pick_chance: 		1,
		time: 				1,
		image: 				'cards/hideout.jpg',
		power: 				false,
		armor: 				0,
		health: 			false,
		abilities: 			{hide_ally: 1, echo: 1, righthand: 1},
		quote: '\"Sometimes, you just have to hide.\"',
		max_in_deck: 		1,
	},
	high_witch:{
		name: 				'high witch',
		type: 				'creature',
		subtypes: 			['human','witch'],
		color: 				['colorless'],
		theme: 				[],
		craft_theme: 		[],
		pick_chance: 		1,
		time: 				1,
		image: 				'cards/high_witch.jpg',
		power: 				1,
		armor: 				0,
		health: 			8,
		abilities: 			{curse_all: 1, strike: 1, call_witch: 2},
		hero_version: 			{
			theme: 				['curse_ability'],
			power: 				1,
			armor: 				0,
			health: 			40,
			abilities: 			{curse: 1, strike_unit: 1, call_witch: 2},
		},
		quote: '\"Leader of witches.\"',
	},
	historian:{
		name: 				'historian',
		type: 				'creature',
		subtypes: 			['human','clerk'],
		color: 				['colorless'],
		theme: 				[],
		craft_theme: 		[],
		pick_chance: 		1,
		time: 				1,
		image: 				'cards/historian.jpg',
		image_position: 	'top',
		power: 				1,
		armor: 				0,
		health: 			5,
		abilities: 			{strike: 1, reclaim: 10},
		hero_version: 			{
			theme: 				['reclaim_ability','draw_cards_ability','hasten_ability'],
			power: 				2,
			armor: 				0,
			health: 			40,
			abilities: 			{strike_unit: 1, reclaim: 10},
		},
		quote: '\"We can learn a lot from what has happened before.\"',
	},
	horse:{
		name: 				'horse',
		type: 				'creature',
		subtypes: 			['animal','hoofed'],
		color: 				['colorless'],
		theme: 				[],
		not_theme: 			[],
		craft_theme: 		[],
		pick_chance: 		1,
		time: 				1,
		image: 				'cards/horse.jpg',
		image_position: 	'top left',
		power: 				1,
		armor: 				0,
		health: 			5,
		abilities: 			{charge: 1, strike: 1},
		hero_version: 			{
			theme: 				['subtype_hoofed','run_away_ability','charge_ability','flying_ability'],
			not_theme: 			['projectile_ability','subtype_rogue','add_creature_card_to_deck_ability','summon_creature_ability'],
			power: 				2,
			armor: 				0,
			health: 			40,
			abilities: 			{strike_unit: 1, ally_charges: 1},
		},
		quote: '\"A mighty beast of the plains.\"',
	},
	house:{
		name: 				'house',
		type: 				'structure',
		subtypes: 			['wall','villager'],
		color: 				['colorless'],
		theme: 				['type_creature'],
		not_theme: 			['type_structure'],
		craft_theme: 		[],
		pick_chance: 		1,
		time: 				1,
		image: 				'cards/house.jpg',
		power: 				false,
		armor: 				0,
		health: 			5,
		abilities: 			{heal: 1, cleanse: 1, fortify_ally: 1},
		hero_version: 			{
			theme: 				['subtype_villager','fortifying_hero'],
			not_theme: 			['empower_hero_ability','type_structure','damaging_hero'],
			power: 				false,
			armor: 				0,
			health: 			40,
			abilities: 			{heal: 1, cleanse: 1, fortify_ally: 1},
		},
		quote: '\"A nice place to rest.\"',
	},
	hungering_ghost:{
		name: 				'hungering ghost',
		type: 				'creature',
		subtypes: 			['undead','spirit'],
		color: 				['colorless'],
		theme: 				['resurrect_ability'],
		pick_chance: 		1,
		time: 				1,
		image: 				'cards/hungering_ghost.jpg',
		image_position: 	'top',
		power: 				2,
		armor: 				0,
		health: 			1,
		abilities: 			{strike: 1, adrenaline: 5, undead: 1, gain_resurrect_charge: 1},
		hero_version: 			{
			theme: 				['resurrect_ability','ally_creature_death_proc_ability'],
			not_theme: 			['subtype_cleric','subtype_animal'],
			power: 				2,
			armor: 				0,
			health: 			40,
			abilities: 			{strike_unit: 1, adrenaline_hv: 1, undead: 1, gain_resurrect_charge: 1},
		},
		quote: '\"The Great War has left the dead wanting for more.\"',
	},
	ignite:{
		name: 				'ignite',
		type: 				'spell',
		subtypes: 			['tactic'],
		color: 				['colorless'],
		theme: 				[],
		craft_theme: 		[],
		pick_chance: 		1,
		time: 				1,
		image: 				'cards/ignite.jpg',
		power: 				false,
		armor: 				0,
		health: 			false,
		abilities: 			{burn: 1, echo: 1},
		quote: '\"Lets light the fire.\"',
		max_in_deck: 		2,
	},
	initiate:{
		name: 				'initiate',
		type: 				'creature',
		subtypes: 			['human','witch'],
		color: 				['colorless'],
		theme: 				[],
		craft_theme: 		[],
		pick_chance: 		1,
		time: 				1,
		image: 				'cards/initiate.jpg',
		image_position: 	'top',
		power: 				1,
		armor: 				0,
		health: 			4,
		abilities: 			{cursed_entry: 1, strike: 1},
		hero_version: 			{
			theme: 				['enemy_unit_card_played_proc_ability','on_play_proc_ability','retreat_ability'],
			not_theme: 			['movement_ability','fear_ability'],
			power: 				2,
			armor: 				0,
			health: 			40,
			abilities: 			{curse_arrivals: 1, strike_unit: 1},
		},
		quote: '\"I did it! How do I do it again?\"',
	},
	iron_shield:{
		name: 				'iron shield',
		type: 				'artifact',
		subtypes: 			['gear'],
		color: 				['colorless'],
		theme: 				[],
		not_theme: 			['fragile_ability','artifact_death_proc_ability'],
		craft_theme: 		[],
		pick_chance: 		1,
		time: 				1,
		image: 				'cards/iron_shield.jpg',
		power: 				false,
		armor: 				0,
		health: 			false,
		abilities: 			{fortify_hero: 1},
		quote: '\"When they shoot at you, raise your shield.\"',
		max_in_deck: 		2,
	},
	jump_scare:{
		name: 				'jump scare',
		type: 				'spell',
		subtypes: 			['tactic'],
		color: 				['colorless'],
		theme: 				[],
		not_theme: 			[],
		craft_theme: 		[],
		pick_chance: 		1,
		time: 				1,
		image: 				'cards/jump_scare.jpg',
		image_position: 	'top right',
		power: 				false,
		armor: 				0,
		health: 			false,
		abilities: 			{fear: 1, echo: 1},
		quote: '\"Boo!\"',
		max_in_deck: 		1,
	},
	lamb:{
		name: 				'lamb',
		type: 				'creature',
		subtypes: 			['animal','hoofed'],
		color: 				['colorless'],
		theme: 				[],
		needs_theme: 		[],
		craft_theme: 		[],
		pick_chance: 		0,
		time: 				1,
		image: 				'cards/lamb.jpg',
		image_position: 	'top right',
		power: 				false,
		armor: 				0,
		health: 			1,
		abilities: 			{final_restore: 2},
		quote: '\"It\'s so fluffy!\"',
	},
	lava_boulder:{
		name: 				'lava boulder',
		type: 				'artifact',
		subtypes: 			['trinket'],
		color: 				['colorless'],
		theme: 				[],
		not_theme: 			[],
		craft_theme: 		[],
		pick_chance: 		1,
		time: 				1,
		image: 				'cards/lava_boulder.jpg',
		power: 				false,
		armor: 				0,
		health: 			false,
		abilities: 			{burn: 1, burning_hero: 1},
		quote: '\"When they come with swords drawn, put some of those in their way.\"',
	},
	lava_guard:{
		name: 				'lava guard',
		type: 				'creature',
		subtypes: 			['human','warrior'],
		color: 				['colorless'],
		theme: 				[],
		craft_theme: 		[],
		pick_chance: 		1,
		time: 				1,
		image: 				'cards/lava_guard.jpg',
		image_position: 	'top left',
		power: 				1,
		armor: 				0,
		health: 			5,
		abilities: 			{strike: 1, burning_aura: 1, guard: 1},
		hero_version: 			{
			theme: 				['receive_damage_proc_ability','ally_takes_damage_proc_ability','burn_ability'],
			not_theme: 			['enrage_ability','weaken_ability','doom_ability','poison_ability','curse_ability','damaging_hero','ally_hero_damaged_proc_ability','type_structure','subtype_rogue','one_health_creature','run_away_ability','subtype_witch','projectile_ability','subtype_undead','subtype_mage','fear_ability'],
			power: 				2,
			armor: 				0,
			health: 			40,
			abilities: 			{strike_unit: 1, ignites: 1, allies_guard: 1},
		},
		quote: '\"We will defend our hero with fire.\"',
	},
	lavashroom:{
		name: 				'lavashroom',
		type: 				'creature',
		subtypes: 			['fungus'],
		color: 				['colorless'],
		theme: 				[],
		needs_theme: 		['sacrifice_ally_ability','burn_ability'],
		craft_theme: 		[],
		pick_chance: 		1,
		time: 				1,
		image: 				'cards/lavashroom.jpg',
		image_position: 	'top',
		power: 				2,
		armor: 				0,
		health: 			6,
		abilities: 			{strike: 1, spawn_sporeling: 2, burning_aura: 1},
		hero_version: 			{
			theme: 				['burn_ability','subtype_fungus','sacrifice_ally_ability'],
			not_theme: 			['subtype_undead','subtype_human','type_structure','damaging_hero','subtype_insect','one_health_creature'],
			power: 				1,
			armor: 				0,
			health: 			40,
			abilities: 			{strike_unit: 1, spawn_sporeling: 2, burning_aura: 1},
		},
		quote: '\"Can you believe that stuff survives in the volcano?!\"',
	},
	laurel_charm:{
		name: 				'laurel charm',
		type: 				'artifact',
		subtypes: 			['trinket','plant'],
		color: 				['colorless'],
		theme: 				['empower_hero_ability','kill_proc_ability'],
		needs_theme: 		['empower_hero_ability','kill_proc_ability'],
		craft_theme: 		[],
		pick_chance: 		1,
		time: 				1,
		image: 				'cards/laurel_charm.jpg',
		power: 				false,
		armor: 				0,
		health: 			false,
		abilities: 			{adrenal_kills: 1},
		quote: '\"Prove yourself and you will gain incredible power.\"',
		max_in_deck: 		1,
	},
	leaf_bug:{
		name: 				'leaf bug',
		type: 				'creature',
		subtypes: 			['animal','insect','plant'],
		color: 				['colorless'],
		theme: 				[],
		needs_theme: 		[],
		craft_theme: 		[],
		pick_chance: 		1,
		time: 				1,
		image: 				'cards/leaf_bug.jpg',
		power: 				1,
		armor: 				0,
		health: 			1,
		abilities: 			{strike: 1, hide: 1},
		hero_version: 			{
			theme: 				['subtype_insect','evade_ability','buff_hero_ability','random_debuffs'],
			not_theme: 			['subtype_human','retreat_ability','ally_hero_damaged_proc_ability','enemy_damaged_by_hero_proc_ability','grant_hero_stealth_ability','resurrect_ability','grant_stealth_ability'],
			power: 				2,
			armor: 				0,
			health: 			40,
			abilities: 			{strike_unit: 1, hide: 1},
		},
		quote: '\"Those are so hard to find...\"',
	},
	leaf_caster:{
		name: 				'leaf caster',
		type: 				'creature',
		subtypes: 			['human','mage'],
		color: 				['colorless'],
		theme: 				['subtype_plant'],
		craft_theme: 		[],
		pick_chance: 		1,
		time: 				1,
		image: 				'cards/leaf_caster.jpg',
		image_position: 	'top',
		power: 				false,
		armor: 				0,
		health: 			5,
		abilities: 			{arcane_bolt: 1, regenerate_ally: 1},
		hero_version: 			{
			theme: 				['subtype_mage','grant_regeneration_ability','subtype_arcane'],
			not_theme: 			['empower_hero_ability','empower_ally_ability','type_structure'],
			power: 				false,
			armor: 				0,
			health: 			40,
			abilities: 			{arcane_bolt: 2, regenerate_ally: 1},
		},
		quote: '\"Unlocking the magic within the leaves.\"',
	},
	leaf_cleric:{
		name: 				'leaf cleric',
		type: 				'creature',
		subtypes: 			['human','cleric'],
		color: 				['colorless'],
		theme: 				['subtype_plant'],
		needs_theme: 		['resurrect_ability','ally_creature_death_proc_ability'],
		craft_theme: 		[],
		pick_chance: 		1,
		time: 				1,
		image: 				'cards/leaf_cleric.jpg',
		image_position: 	'top',
		power: 				1,
		armor: 				0,
		health: 			5,
		abilities: 			{strike: 1, regenerating_deaths: 1},
		hero_version: 			{
			theme: 				['ally_creature_death_proc_ability','resurrect_ability','summon_creature_ability','grant_regeneration_ability'],
			not_theme: 			['subtype_fungus','movement_ability','empower_hero_ability','damaging_hero','doom_ability','poison_ability','curse_ability','subtype_insect'],
			power: 				1,
			armor: 				0,
			health: 			40,
			abilities: 			{strike_unit: 1, regenerating_deaths: 1},
		},
		quote: '\"You may hurt us, but we will regrow.\"',
	},
	leafy_potion:{
		name: 				'leafy potion',
		type: 				'artifact',
		subtypes: 			['potion','plant'],
		color: 				['colorless'],
		theme: 				['heal_hero_ability'],
		needs_theme: 		[],
		not_theme: 			[],
		craft_theme: 		[],
		pick_chance: 		1,
		time: 				1,
		image: 				'cards/leafy_potion.jpg',
		power: 				false,
		armor: 				0,
		health: 			false,
		abilities: 			{regenerate_hero: 1, limited_uses: 2},
		quote: '\"Has a herbal taste.\"',
		max_in_deck: 		2,
	},
	leecher:{
		name: 				'leecher',
		type: 				'creature',
		subtypes: 			['animal','worm'],
		color: 				['colorless'],
		theme: 				['empower_hero_ability','active_healing_ability'],
		craft_theme: 		[],
		pick_chance: 		1,
		time: 				1,
		image: 				'cards/leecher.jpg',
		image_position: 	'top right',
		power: 				1,
		armor: 				0,
		health: 			1,
		abilities: 			{strike: 1, weakening_touch: 1, leech: 1},
		hero_version: 			{
			theme: 				['weaken_ability','heal_hero_ability','guard_ability'],
			not_theme: 			['destroy_ability','burn_ability','poison_ability'],
			power: 				2,
			armor: 				0,
			health: 			40,
			abilities: 			{strike_unit: 1, weakening_touch: 1, leech: 1},
		},
		quote: '\"It will keep sucking until it is full.\"',
	},
	lena:{
		name: 				'lena',
		type: 				'creature',
		subtypes: 			['human','warrior'],
		color: 				['colorless'],
		theme: 				['receive_damage_proc_ability','ally_takes_damage_proc_ability'],
		not_theme: 			['evade_ability','dealt_damage_proc_ability'],
		craft_theme: 		[],
		pick_chance: 		1,
		time: 				1,
		image: 				'cards/lena.jpg',
		image_position: 	'top',
		power: 				4,
		armor: 				0,
		health: 			12,
		abilities: 			{backlash_all: 2, strike: 2, evade: 3},
		hero_version: 			{
			theme: 				['receive_damage_proc_ability','ally_takes_damage_proc_ability'],
			not_theme: 			['one_health_creature','type_structure','ally_hero_damaged_proc_ability','no_power_creature'],
			power: 				1,
			armor: 				0,
			health: 			40,
			abilities: 			{backlash_all: 2, strike_unit: 1, evade: 3},
		},
		quote: '\"The men could do it! Now you must work just as hard!\"',
		unique: true,
	},
	levitate:{
		name: 				'levitate',
		type: 				'spell',
		subtypes: 			['arcane'],
		color: 				['colorless'],
		theme: 				['flying_ability','evade_ability'],
		craft_theme: 		[],
		pick_chance: 		1,
		time: 				1,
		image: 				'cards/levitate.jpg',
		image_position: 	'top',
		power: 				false,
		armor: 				0,
		health: 			false,
		abilities: 			{levitate: 5, righthand: 1},
		quote: '\"Look at me soar!\"',
		max_in_deck: 		1,
	},
	library:{
		name: 				'library',
		type: 				'structure',
		subtypes: 			['clerk'],
		color: 				['colorless'],
		theme: 				[],
		craft_theme: 		[],
		pick_chance: 		1,
		time: 				1,
		image: 				'cards/library.jpg',
		power: 				false,
		armor: 				0,
		health: 			8,
		abilities: 			{reclaim: 5, draw_cards: 5, hasten: 1},
		hero_version: 			{
			theme: 				['subtype_clerk','repairing_ability','reclaim_ability'],
			power: 				false,
			armor: 				0,
			health: 			40,
			abilities: 			{reclaim: 5, draw_cards: 5, hasten: 1},
		},
		quote: '\"A place of infinite knowledge.\"',
	},
	ligtning_strike:{
		name: 				'ligtning strike',
		type: 				'spell',
		subtypes: 			['arcane'],
		color: 				['colorless'],
		theme: 				['aoe','subtype_mage'],
		craft_theme: 		[],
		pick_chance: 		1,
		time: 				1,
		image: 				'cards/ligtning_strike.jpg',
		power: 				false,
		armor: 				0,
		health: 			false,
		abilities: 			{lightning: 6},
		quote: '\"I always hits the highest point!\"',
		max_in_deck: 		2,
	},
	lion:{
		name: 				'lion',
		type: 				'creature',
		subtypes: 			['animal','carnivore'],
		color: 				['colorless'],
		theme: 				[],
		craft_theme: 		[],
		pick_chance: 		1,
		time: 				1,
		image: 				'cards/lion.jpg',
		power: 				2,
		armor: 				0,
		health: 			6,
		abilities: 			{empower_animal: 10, strike: 1, morph_griffin_eagle: 1},
		hero_version: 			{
			theme: 				['subtype_carnivore','enrage_ability'],
			not_theme: 			['burn_ability','subtype_witch','doom_ability','subtype_human','subtype_undead','subtype_fungus','subtype_giant'],
			power: 				2,
			armor: 				0,
			health: 			40,
			abilities: 			{strike_unit: 1, empower_animal: 10},
		},
		quote: '\"The king of the jungle.\"',
	},
	magic_dust:{
		name: 				'magic dust',
		type: 				'spell',
		subtypes: 			['arcane'],
		color: 				['colorless'],
		theme: 				['random_debuffs'],
		needs_theme: 		['subtype_arcane','echo_ability','random_debuffs'],
		craft_theme: 		[],
		pick_chance: 		1,
		time: 				1,
		image: 				'cards/magic_dust.jpg',
		power: 				false,
		armor: 				0,
		health: 			false,
		abilities: 			{burn: 1, curse: 1, doom: 1, poison: 1, echo: 1},
		quote: '\"A sprinkle of magic.\"',
		max_in_deck: 		1,
	},
	magic_portal:{
		name: 				'magic portal',
		type: 				'structure',
		subtypes: 			['wall','mage'],
		color: 				['colorless'],
		theme: 				[],
		not_theme: 			[],
		craft_theme: 		[],
		pick_chance: 		1,
		time: 				1,
		image: 				'cards/magic_portal.jpg',
		power: 				false,
		armor: 				0,
		health: 			8,
		abilities: 			{unsummon_ally: 1, summon_creature: 5},
		hero_version: 			{
			theme: 				['ally_unit_card_played_proc_ability','sacrifice_ally_ability','summon_creature_ability','repairing_ability','hasten_ability'],
			not_theme: 			['empower_hero_ability','damaging_hero','run_away_ability','resurrect_ability','one_health_creature','subtype_fungus'],
			power: 				false,
			armor: 				0,
			health: 			40,
			abilities: 			{unsummon_ally: 1, summon_creature: 3},
		},
		quote: '\"Please tell me we do not have to go there.\"',
	},
	mammoth:{
		name: 				'mammoth',
		type: 				'creature',
		subtypes: 			['animal','trunked'],
		color: 				['colorless'],
		theme: 				[],
		craft_theme: 		[],
		pick_chance: 		1,
		time: 				1,
		image: 				'cards/mammoth.jpg',
		image_position: 	'top right',
		power: 				2,
		armor: 				0,
		health: 			8,
		abilities: 			{empowered_by_enemies: 1, strike: 1, trample: 1},
		hero_version: 			{
			theme: 				['buff_hero_ability','subtype_trunked','charge_ability','kill_proc_ability'],
			not_theme: 			['subtype_human','subtype_undead','destroy_ability','poison_ability','burn_ability','doom_ability','subtype_fungus'],
			power: 				1,
			armor: 				0,
			health: 			40,
			abilities: 			{empowered_by_enemies: 1, strike_unit: 1, trample: 1},
		},
		quote: '\"Being hunted to near extinction in the past, these animals fear large groups.\"',
	},
	mana_beetle:{
		name: 				'mana beetle',
		type: 				'creature',
		subtypes: 			['animal','insect'],
		color: 				['colorless'],
		theme: 				['echo_ability'],
		needs_theme: 		['echo_ability'],
		craft_theme: 		[],
		pick_chance: 		1,
		time: 				1,
		image: 				'cards/mana_beetle.jpg',
		power: 				1,
		armor: 				0,
		health: 			1,
		abilities: 			{strike: 1, healing_spells: 1, final_hasten: 1},
		hero_version: 			{
			theme: 				['echo_ability','any_spell_card_played_proc_ability','add_spell_card_to_deck_ability'],
			not_theme: 			['subtype_warrior','subtype_rogue','empower_ally_ability','retreat_ability','subtype_golem','grant_flying_ability','ally_creature_death_proc_ability'],
			power: 				1,
			armor: 				0,
			health: 			40,
			abilities: 			{strike_unit: 1, healing_spells: 1, desperate_haste: 1},
		},
		quote: '\"Those wander around mana pools.\"',
	},
	mana_cleric:{
		name: 				'mana cleric',
		type: 				'creature',
		subtypes: 			['human','cleric'],
		color: 				['colorless'],
		theme: 				[],
		needs_theme: 		['resurrect_ability','hasten_ability','ally_creature_death_proc_ability'],
		craft_theme: 		[],
		pick_chance: 		1,
		time: 				1,
		image: 				'cards/mana_cleric.jpg',
		image_position: 	'top',
		power: 				1,
		armor: 				0,
		health: 			5,
		abilities: 			{strike: 1, hastening_deaths: 1},
		hero_version: 			{
			theme: 				['ally_creature_death_proc_ability','resurrect_ability','add_creature_card_to_deck_ability'],
			not_theme: 			['movement_ability','buff_hero_ability','doom_ability','poison_ability','curse_ability'],
			power: 				1,
			armor: 				0,
			health: 			40,
			abilities: 			{strike_unit: 1, hastening_deaths: 2},
		},
		quote: '\"Your spirit will be turned into energy.\"',
	},
	mana_druid:{
		name: 				'mana druid',
		type: 				'creature',
		subtypes: 			['human','cleric','mage'],
		color: 				['colorless'],
		theme: 				[],
		needs_theme: 		['echo_ability'],
		craft_theme: 		[],
		pick_chance: 		1,
		time: 				1,
		image: 				'cards/mana_druid.jpg',
		image_position: 	'top',
		power: 				false,
		armor: 				0,
		health: 			5,
		abilities: 			{spell_bolt: 1, healing_spells: 1, cleansing_spells: 2},
		hero_version: 			{
			theme: 				['echo_ability','any_spell_card_played_proc_ability','subtype_cleric','add_spell_card_to_deck_ability'],
			not_theme: 			['subtype_witch','subtype_warrior','burn_ability','curse_ability','doom_ability','poison_ability','ally_creature_death_proc_ability'],
			power: 				false,
			armor: 				0,
			health: 			40,
			abilities: 			{spell_bolt: 1, healing_spells: 1, cleansing_spells: 1},
		},
		quote: '\"Her magic feeds the forest.\"',
	},
	mana_leaf:{
		name: 				'mana leaf',
		type: 				'structure',
		subtypes: 			['plant'],
		color: 				['colorless'],
		theme: 				[],
		craft_theme: 		[],
		pick_chance: 		1,
		time: 				1,
		image: 				'cards/mana_leaf.jpg',
		power: 				false,
		armor: 				0,
		health: 			1,
		abilities: 			{draw_cards: 10, regenerate_ally: 1, regrows: 10},
		hero_version: 			{
			theme: 				['reclaim_ability','subtype_plant','hasten_ability'],
			not_theme: 			['empower_hero_ability','damaging_hero','subtype_witch','subtype_warrior','poison_ability','type_add_card_to_deck_ability','ally_creature_death_proc_ability'],
			power: 				false,
			armor: 				0,
			health: 			40,
			abilities: 			{draw_cards: 10, hasten: 1, regenerate_ally: 1},
		},
		quote: '\"A rare plant sought after by many mages.\"',
	},
	mana_mage:{
		name: 				'mana mage',
		type: 				'creature',
		subtypes: 			['human','mage'],
		color: 				['colorless'],
		theme: 				[],
		needs_theme: 		['echo_ability'],
		craft_theme: 		[],
		pick_chance: 		1,
		time: 				1,
		image: 				'cards/mana_mage.jpg',
		image_position: 	'top',
		power: 				false,
		armor: 				0,
		health: 			5,
		abilities: 			{spell_bolt: 2},
		hero_version: 			{
			theme: 				['echo_ability','any_spell_card_played_proc_ability','add_spell_card_to_deck_ability'],
			not_theme: 			['subtype_witch','subtype_warrior','ally_creature_death_proc_ability'],
			power: 				false,
			armor: 				0,
			health: 			40,
			abilities: 			{arcane_bolt: 1, spell_bolt: 1},
		},
		quote: '\"Magic flows through her.\"',
	},
	mana_orb:{
		name: 				'mana orb',
		type: 				'artifact',
		subtypes: 			['trinket'],
		color: 				['colorless'],
		theme: 				['type_spell','echo_ability'],
		needs_theme: 		['echo_ability'],
		not_theme: 			[],
		craft_theme: 		[],
		pick_chance: 		1,
		time: 				1,
		image: 				'cards/mana_orb.jpg',
		power: 				false,
		armor: 				0,
		health: 			false,
		abilities: 			{spell_bolt: 1},
		quote: '\"Endless magical energy.\"',
	},
	mana_pet:{
		name: 				'mana pet',
		type: 				'creature',
		subtypes: 			['animal','arcane'],
		color: 				['colorless'],
		theme: 				[],
		needs_theme: 		[],
		craft_theme: 		[],
		pick_chance: 		1,
		time: 				1,
		image: 				'cards/mana_pet.jpg',
		image_position: 	'right',
		power: 				1,
		armor: 				0,
		health: 			1,
		abilities: 			{strike: 1, final_hasten_all: 1},
		hero_version: 			{
			theme: 				['subtype_arcane','arcane_bolts_ability','heal_hero_ability'],
			not_theme: 			['subtype_witch','subtype_warrior','empower_ally_ability','grant_stealth_ability','retreat_ability','subtype_golem','grant_flying_ability',],
			power: 				1,
			armor: 				0,
			health: 			40,
			abilities: 			{strike_unit: 1, desperate_haste: 2},
		},
		quote: '\"A favorite pet for many mages.\"',
	},
	mana_pool:{
		name: 				'mana pool',
		type: 				'structure',
		subtypes: 			['wall'],
		color: 				['colorless'],
		theme: 				[],
		needs_theme: 		['echo_ability'],
		craft_theme: 		[],
		pick_chance: 		1,
		time: 				1,
		image: 				'cards/mana_pool.jpg',
		power: 				false,
		armor: 				0,
		health: 			5,
		abilities: 			{hasten: 1, spell_bolt: 1, cleansing_spells: 1},
		hero_version: 			{
			theme: 				['repairing_ability','echo_ability','any_spell_card_played_proc_ability','add_spell_card_to_deck_ability'],
			not_theme: 			['subtype_witch','subtype_warrior','ally_creature_death_proc_ability'],
			power: 				false,
			armor: 				0,
			health: 			40,
			abilities: 			{desperate_haste: 1, spell_bolt: 1, cleansing_spells: 1},
		},
		quote: '\"So this is where they fill the mana potions.\"',
	},
	mana_potion:{
		name: 				'mana potion',
		type: 				'artifact',
		subtypes: 			['potion'],
		color: 				['colorless'],
		theme: 				['draw_cards_ability'],
		needs_theme: 		[],
		not_theme: 			[],
		craft_theme: 		[],
		pick_chance: 		1,
		time: 				1,
		image: 				'cards/mana_potion.jpg',
		power: 				false,
		armor: 				0,
		health: 			false,
		abilities: 			{hasten: 1, limited_uses: 2},
		quote: '\"Drinking this will fill you with energy.\"',
		max_in_deck: 		1,
	},
	mana_rogue:{
		name: 				'mana rogue',
		type: 				'creature',
		subtypes: 			['human','rogue'],
		color: 				['colorless'],
		theme: 				['echo_ability','add_spell_card_to_deck_ability'],
		needs_theme: 		[],
		not_theme: 			['plunder_ability'],
		craft_theme: 		[],
		pick_chance: 		1,
		time: 				1,
		image: 				'cards/mana_rogue.jpg',
		image_position: 	'top',
		power: 				1,
		armor: 				0,
		health: 			5,
		abilities: 			{strike: 1, spellpower: 5, evade: 3},
		hero_version: 			{
			theme: 				['echo_ability','any_spell_card_played_proc_ability','add_spell_card_to_deck_ability','subtype_rogue','evading_hero','heal_hero_ability'],
			not_theme: 			['subtype_witch','subtype_animal','dealt_damage_proc_ability','burn_ability','curse_ability','empower_ally_ability','kill_proc_ability','nurture_ability','summon_structure_ability','retreat_ability'],
			power: 				2,
			armor: 				0,
			health: 			40,
			abilities: 			{strike_unit: 1, spellpower_hv: 1, evade: 3},
		},
		quote: '\"Enchanted to strike hard.\"',
	},
	mana_skeleton:{
		name: 				'mana skeleton',
		type: 				'creature',
		subtypes: 			['undead'],
		color: 				['colorless'],
		theme: 				['resurrect_ability'],
		craft_theme: 		[],
		pick_chance: 		1,
		time: 				1,
		image: 				'cards/mana_skeleton.jpg',
		image_position: 	'top',
		power: 				1,
		armor: 				0,
		health: 			1,
		abilities: 			{strike: 1, hasten: 1, gain_resurrect_charge: 1, undead: 1},
		hero_version: 			{
			theme: 				['resurrect_ability','ally_creature_death_proc_ability'],
			not_theme: 			['type_structure','evade_ability'],
			power: 				2,
			armor: 				0,
			health: 			40,
			abilities: 			{strike_unit: 1, desperate_haste: 1, gain_resurrect_charge: 1, undead: 1},
		},
		quote: '\"An apprentice made a tiny mistake during a dangerous ritual.\"',
	},
	mana_warrior:{
		name: 				'mana warrior',
		type: 				'creature',
		subtypes: 			['human','warrior'],
		color: 				['colorless'],
		theme: 				['echo_ability','add_spell_card_to_deck_ability'],
		needs_theme: 		[],
		not_theme: 			[],
		craft_theme: 		[],
		pick_chance: 		1,
		time: 				1,
		image: 				'cards/mana_warrior.jpg',
		image_position: 	'top right',
		power: 				2,
		armor: 				0,
		health: 			6,
		abilities: 			{strike: 1, spellpower: 5},
		hero_version: 			{
			theme: 				['any_spell_card_played_proc_ability','add_spell_card_to_deck_ability','subtype_warrior'],
			not_theme: 			['subtype_witch','subtype_animal','subtype_undead','dealt_damage_proc_ability','burn_ability','curse_ability','empower_hero_ability','doom_ability','fragile_ability'],
			power: 				2,
			armor: 				0,
			health: 			40,
			abilities: 			{strike_unit: 1, spellpower_hv: 1},
		},
		quote: '\"Enchanted to be victorious.\"',
	},
	mana_witch:{
		name: 				'mana witch',
		type: 				'creature',
		subtypes: 			['human','witch'],
		color: 				['colorless'],
		theme: 				[],
		needs_theme: 		['echo_ability'],
		craft_theme: 		[],
		pick_chance: 		1,
		time: 				1,
		image: 				'cards/mana_witch.jpg',
		image_position: 	'top',
		power: 				1,
		armor: 				0,
		health: 			5,
		abilities: 			{strike: 1, cursed_spells: 1},
		hero_version: 			{
			theme: 				['echo_ability','any_spell_card_played_proc_ability','subtype_witch'],
			not_theme: 			['subtype_mage','subtype_warrior','summon_structure_ability','type_structure','doom_ability','poison_ability','burn_ability'],
			power: 				2,
			armor: 				0,
			health: 			40,
			abilities: 			{strike_unit: 1, cursed_spells: 1},
		},
		quote: '\"Cursed magic flows through her.\"',
	},
	mandrake_witch:{
		name: 				'mandrake witch',
		type: 				'creature',
		subtypes: 			['human','witch','plant'],
		color: 				['colorless'],
		theme: 				[],
		craft_theme: 		[],
		pick_chance: 		1,
		time: 				1,
		image: 				'cards/mandrake_witch.jpg',
		power: 				1,
		armor: 				0,
		health: 			4,
		abilities: 			{strike: 1, nurture: 1},
		hero_version: 			{
			theme: 				['subtype_witch'],
			not_theme: 			['retreat_ability'],
			power: 				1,
			armor: 				0,
			health: 			40,
			abilities: 			{strike_unit: 1, nurture: 2},
		},
		quote: '\"The goddesses bled our sons and lovers for their Great War, and when there was nothing left, they looked to us.\"<br/><br/>Credit: Pyrothecat',
	},
	mason:{
		name: 				'mason',
		type: 				'creature',
		subtypes: 			['human','villager'],
		color: 				['colorless'],
		theme: 				[],
		craft_theme: 		[],
		pick_chance: 		1,
		time: 				1,
		image: 				'cards/mason.jpg',
		power: 				1,
		armor: 				0,
		health: 			5,
		abilities: 			{build_wall: 1, strike: 1},
		hero_version: 			{
			theme: 				['repairing_ability','projectile_ability','summon_structure_ability'],
			not_theme: 			['subtype_tower','subtype_gear','thorns_ability'],
			power: 				2,
			armor: 				0,
			health: 			40,
			abilities: 			{build_walls: 2, strike_unit: 1},
		},
		quote: '\"There is no shame in hiding behind a wall.\" - Theodull, the ancient king',
	},
	medic:{
		name: 				'medic',
		type: 				'creature',
		subtypes: 			['human','warrior'],
		color: 				['colorless'],
		theme: 				[],
		craft_theme: 		[],
		pick_chance: 		1,
		time: 				1,
		image: 				'cards/medic.jpg',
		image_position: 	'top',
		power: 				1,
		armor: 				0,
		health: 			5,
		abilities: 			{strike: 1, first_aid: 1},
		hero_version: 			{
			theme: 				['receive_damage_proc_ability','ally_takes_damage_proc_ability'],
			not_theme: 			['type_structure','fear_ability','poison_ability','burn_ability'],
			power: 				2,
			armor: 				0,
			health: 			40,
			abilities: 			{strike_unit: 1, first_aid: 1},
		},
		quote: '\"During a battle medics can reduce your losses. Do not underestimate their effect.\" - Theodull, the ancient king',
	},
	medical_bot:{
		name: 				'medical bot',
		type: 				'structure',
		subtypes: 			['automaton'],
		color: 				['colorless'],
		theme: 				[],
		not_theme: 			['type_structure'],
		needs_theme: 		[],
		craft_theme: 		[],
		pick_chance: 		1,
		time: 				1,
		image: 				'cards/medical_bot.jpg',
		image_position: 	'top',
		power: 				2,
		armor: 				0,
		health: 			6,
		abilities: 			{strike: 1, first_aid: 1},
		hero_version: 			{
			theme: 				['receive_damage_proc_ability','ally_takes_damage_proc_ability'],
			not_theme: 			['subtype_fungus','thorns_ability','burn_ability','fear_ability','type_structure','curse_ability'],
			power: 				2,
			armor: 				0,
			health: 			40,
			abilities: 			{strike_unit: 1, first_aid: 1},
		},
		quote: '\"Once the war started, Lucia built these to help the injured.\"',
	},
	medical_droid:{
		name: 				'medical droid',
		type: 				'structure',
		subtypes: 			['automaton'],
		color: 				['colorless'],
		theme: 				[],
		not_theme: 			['type_structure'],
		needs_theme: 		[],
		craft_theme: 		[],
		pick_chance: 		1,
		time: 				1,
		image: 				'cards/medical_droid.jpg',
		image_position: 	'top',
		power: 				1,
		armor: 				0,
		health: 			4,
		abilities: 			{strike: 1, first_aid: 1},
		hero_version: 			{
			theme: 				['receive_damage_proc_ability','ally_takes_damage_proc_ability'],
			not_theme: 			['subtype_fungus','thorns_ability','burn_ability','fear_ability','type_structure','curse_ability'],
			power: 				2,
			armor: 				0,
			health: 			40,
			abilities: 			{strike_unit: 1, first_aid: 1},
		},
		quote: '\"Built by Lucia to help the injured.\"',
	},
	meditation:{
		name: 				'meditation',
		type: 				'spell',
		subtypes: 			['ritual'],
		color: 				['colorless'],
		theme: 				[],
		needs_theme: 		['buff_hero_ability','subtype_ritual','bolster_hero_ability'],
		craft_theme: 		[],
		pick_chance: 		1,
		time: 				1,
		image: 				'cards/meditation.jpg',
		power: 				false,
		armor: 				0,
		health: 			false,
		abilities: 			{bolster_hero: 10},
		quote: '\"Let\'s all calm down and think about it for a while.\"',
		max_in_deck: 		1,
	},
	meteor_shower:{
		name: 				'meteor shower',
		type: 				'spell',
		subtypes: 			['arcane'],
		color: 				['colorless'],
		theme: 				['aoe'],
		craft_theme: 		[],
		pick_chance: 		1,
		time: 				1,
		image: 				'cards/meteor_shower.jpg',
		power: 				false,
		armor: 				0,
		health: 			false,
		abilities: 			{once_per_enemy: 1, rock_barrage: 2, ignites: 1},
		quote: '\"Let fire rain from the sky.\"',
		max_in_deck: 		1,
	},
	milk:{
		name: 				'milk',
		type: 				'artifact',
		subtypes: 			['food','potion'],
		color: 				['colorless'],
		theme: 				[],
		not_theme: 			[],
		craft_theme: 		[],
		pick_chance: 		1,
		time: 				1,
		image: 				'cards/milk.jpg',
		power: 				false,
		armor: 				0,
		health: 			false,
		abilities: 			{heal: 1, limited_uses: 3},
		quote: '\"Tasty and nutritious.\"',
	},
	miner:{
		name: 				'miner',
		type: 				'creature',
		subtypes: 			['human','villager'],
		color: 				['colorless'],
		theme: 				['type_structure'],
		craft_theme: 		[],
		pick_chance: 		1,
		time: 				1,
		image: 				'cards/miner.jpg',
		image_position: 	'top',
		power: 				1,
		armor: 				0,
		health: 			5,
		abilities: 			{strike: 1, demolish: 1, scavenge: 5},
		hero_version: 			{
			theme: 				['type_structure','summon_artifact_ability','artifact_death_proc_ability'],
			not_theme: 			['subtype_plant','subtype_rogue','burn_ability','curse_ability','doom_ability','poison_ability','retreat_ability','empower_ally_ability','subtype_food','subtype_fungus','summon_creature_ability','fear_ability'],
			power: 				2,
			armor: 				0,
			health: 			40,
			abilities: 			{strike_unit: 1, demolish: 1, scavenge_hv: 1},
		},
		quote: '\"Do not let them get near the wall.\"',
	},
	monk:{
		name: 				'monk',
		type: 				'creature',
		subtypes: 			['human','cleric'],
		color: 				['colorless'],
		theme: 				[],
		needs_theme: 		['subtype_cleric','buff_hero_ability'],
		not_theme: 			['subtype_animal','subtype_trunked','kill_proc_ability'],
		craft_theme: 		[],
		pick_chance: 		1,
		time: 				1,
		image: 				'cards/monk.jpg',
		image_position: 	'top',
		power: 				1,
		armor: 				0,
		health: 			5,
		abilities: 			{strike: 1, bolstering_entry: 2},
		hero_version: 			{
			theme: 				['buff_hero_ability','heal_hero_ability','subtype_cleric'],
			not_theme: 			['fortify_ability'],
			power: 				1,
			armor: 				0,
			health: 			40,
			abilities: 			{strike_unit: 1, bolster_self: 1},
		},
		quote: '\"Through meditation, we will endure.\"',
	},
	mothers_love:{
		name: 				'mother\'s love',
		type: 				'spell',
		subtypes: 			['ritual'],
		color: 				['colorless'],
		theme: 				['one_health_creature','ally_takes_damage_proc_ability','receive_damage_proc_ability'],
		not_theme: 			['type_structure','subtype_automaton'],
		pick_chance: 		1,
		time: 				1,
		image: 				'cards/mothers_love.jpg',
		power: 				false,
		armor: 				0,
		health: 			false,
		abilities: 			{nurture: 3, echo: 1},
		quote: '\"She will love you. Always.\"',
		max_in_deck: 		1,
	},
	mud_crab:{
		name: 				'mud crab',
		type: 				'creature',
		subtypes: 			['animal','crustacean'],
		color: 				['colorless'],
		theme: 				[],
		pick_chance: 		0,
		time: 				1,
		image: 				'cards/mud_crab.jpg',
		power: 				1,
		armor: 				0,
		health: 			1,
		abilities: 			{guard: 1, strike: 1},
		quote: '\"The crabs grew fat on the carrion of the Great War. Now, they scuttle forth, hungry for the spoils of a second.\"<br/><br/>Credit: Pyrothecat',
	},
	murder:{
		name: 				'murder',
		type: 				'spell',
		subtypes: 			['tactic'],
		color: 				['colorless'],
		theme: 				['aoe'],
		craft_theme: 		[],
		pick_chance: 		1,
		time: 				1,
		image: 				'cards/murder.jpg',
		power: 				false,
		armor: 				0,
		health: 			false,
		abilities: 			{destroy_creature: 1, hide_hero_on_act: 1},
		quote: '\"I wonder who did it...\"',
		max_in_deck: 		1,
	},
	napping_curator:{
		name: 				'napping curator',
		type: 				'creature',
		subtypes: 			['human','clerk'],
		color: 				['colorless'],
		theme: 				['summon_artifact_ability','add_artifact_card_to_deck_ability'],
		needs_theme: 		['summon_artifact_ability','add_artifact_card_to_deck_ability','artifact_death_proc_ability'],
		craft_theme: 		[],
		pick_chance: 		1,
		time: 				1,
		image: 				'cards/napping_curator.jpg',
		power: 				false,
		armor: 				0,
		health: 			5,
		abilities: 			{cracked_sheep: 1},
		hero_version: 			{
			theme: 				['fragile_ability','summon_artifact_ability','add_artifact_card_to_deck_ability','artifact_death_proc_ability'],
			not_theme: 			['damaging_hero','empower_hero_ability','empower_ally_ability'],
			power: 				false,
			armor: 				0,
			health: 			40,
			abilities: 			{cracked_sheep: 1},
		},
		quote: '\"That fossil survived short of three eras embedded in stone, and almost three days under her supervision.\"<br/><br/>Credit: Jal',
	},
	navigator:{
		name: 				'navigator',
		type: 				'creature',
		subtypes: 			['human','rogue','clerk'],
		color: 				['colorless'],
		theme: 				[],
		craft_theme: 		[],
		pick_chance: 		1,
		time: 				1,
		image: 				'cards/navigator.jpg',
		image_position: 	'top',
		power: 				1,
		armor: 				0,
		health: 			5,
		abilities: 			{ally_runs_away: 1, strike: 1, plunder: 7, hasten: 1},
		hero_version: 			{
			theme: 				['subtype_clerk','plunder_ability','summon_artifact_ability','artifact_death_proc_ability'],
			not_theme: 			['subtype_mage','subtype_warrior','subtype_witch','poison_ability','burn_ability','subtype_food'],
			power: 				1,
			armor: 				0,
			health: 			40,
			abilities: 			{ally_runs_away: 1, strike_unit: 1, plunder: 7, hasten: 1},
		},
		quote: '\"The fastest way to the booty? Follow me!\"',
	},
	opossum:{
		name: 				'opossum',
		type: 				'creature',
		subtypes: 			['animal','marsupial'],
		color: 				['colorless'],
		theme: 				[],
		craft_theme: 		[],
		pick_chance: 		1,
		time: 				1,
		image: 				'cards/opossum.jpg',
		power: 				1,
		armor: 				0,
		health: 			3,
		abilities: 			{strike: 1, run_away: 1, coward: 1, resurrect: 1},
		hero_version: 			{
			theme: 				['movement_ability','subtype_marsupial','buff_hero_ability','evading_hero'],
			not_theme: 			['subtype_human','burn_ability','subtype_undead'],
			power: 				1,
			armor: 				0,
			health: 			40,
			abilities: 			{strike_unit: 1, ally_runs_away: 1, gain_resurrect_charge: 1, evade: 5},
		},
		quote: '\"I killed it! - No you did not.\"',
	},
	oracle:{
		name: 				'oracle',
		type: 				'creature',
		subtypes: 			['human','cleric'],
		color: 				['colorless'],
		theme: 				[],
		craft_theme: 		[],
		pick_chance: 		1,
		time: 				1,
		image: 				'cards/oracle.jpg',
		power: 				1,
		armor: 				0,
		health: 			5,
		abilities: 			{strike: 1, doom_all: 1, hasten: 1},
		hero_version: 			{
			theme: 				['doom_ability','type_add_card_to_deck_ability'],
			not_theme: 			['subtype_witch','add_artifact_card_to_deck_ability','subtype_animal'],
			power: 				1,
			armor: 				0,
			health: 			40,
			abilities: 			{strike_unit: 1, doom_all: 2, hasten: 1},
		},
		quote: '\"She calls you to your fate.\"',
	},
	peasant:{
		name: 				'peasant',
		type: 				'creature',
		subtypes: 			['human','villager'],
		color: 				['colorless'],
		theme: 				[],
		not_theme: 			['subtype_animal','subtype_undead','subtype_giant','type_structure','subtype_fungus'],
		craft_theme: 		[],
		pick_chance: 		1,
		time: 				1,
		image: 				'cards/peasant.jpg',
		power: 				1,
		armor: 				0,
		health: 			4,
		abilities: 			{strike: 1, mob_mentality: 5},
		hero_version: 			{
			theme: 				['retreat_ability','on_play_proc_ability','ally_unit_card_played_proc_ability'],
			not_theme: 			['poison_ability','subtype_animal','subtype_undead','subtype_giant','type_structure','subtype_fungus','run_away_ability','slow_unit'],
			power: 				2,
			armor: 				0,
			health: 			40,
			abilities: 			{strike_unit: 1, mob_mentality_hv: 2},
		},
		quote: '\"A lone peasant is not a threat, but let them gather and you have a problem on your hands.\" - Theodull, the ancient king',
	},
	pegasus:{
		name: 				'pegasus',
		type: 				'creature',
		subtypes: 			['animal','hoofed'],
		color: 				['colorless'],
		theme: 				[],
		not_theme: 			[],
		craft_theme: 		[],
		pick_chance: 		1,
		time: 				1,
		image: 				'cards/pegasus.jpg',
		image_position: 	'top left',
		power: 				2,
		armor: 				0,
		health: 			6,
		abilities: 			{charge: 1, strike: 1, flying: 5},
		hero_version: 			{
			theme: 				['subtype_hoofed','run_away_ability','charge_ability','flying_ability'],
			not_theme: 			['projectile_ability','subtype_rogue','add_creature_card_to_deck_ability','summon_creature_ability'],
			power: 				1,
			armor: 				0,
			health: 			40,
			abilities: 			{strike_unit: 1, ally_charges: 1, flying: 5},
		},
		quote: '\"A mighty beast of the sky.\"',
	},
	pile_of_junk:{
		name: 				'pile of junk',
		type: 				'artifact',
		subtypes: 			['trash'],
		color: 				['colorless'],
		theme: 				[],
		not_theme: 			[],
		craft_theme: 		[],
		pick_chance: 		1,
		time: 				1,
		image: 				'cards/pile_of_junk.jpg',
		power: 				false,
		armor: 				0,
		health: 			false,
		abilities: 			{summon_fragile_artifact: 3, fragile: 10},
		quote: '\"Time to get scavenging!\"',
		max_in_deck: 		1,
	},
	pirate:{
		name: 				'pirate',
		type: 				'creature',
		subtypes: 			['human','rogue'],
		color: 				['colorless'],
		theme: 				[],
		craft_theme: 		[],
		pick_chance: 		1,
		time: 				1,
		image: 				'cards/pirate.jpg',
		image_position: 	'top',
		power: 				2,
		armor: 				0,
		health: 			5,
		abilities: 			{run_away: 1, strike: 1, plunder: 5, scavenge: 5},
		hero_version: 			{
			theme: 				['subtype_rogue','plunder_ability','summon_artifact_ability','summon_structure_ability','artifact_death_proc_ability','evading_hero'],
			not_theme: 			['subtype_mage','subtype_warrior','subtype_witch','poison_ability','burn_ability','subtype_villager','fragile_ability'],
			power: 				2,
			armor: 				0,
			health: 			40,
			abilities: 			{strike_unit: 1, plunder: 5, scavenge_hv: 1, evade: 3},
		},
		quote: '\"Time to get the booty!\"',
	},
	pirate_captain:{
		name: 				'pirate captain',
		type: 				'creature',
		subtypes: 			['human','rogue','warrior'],
		color: 				['colorless'],
		theme: 				[],
		craft_theme: 		[],
		pick_chance: 		1,
		time: 				1,
		image: 				'cards/pirate_captain.jpg',
		image_position: 	'top',
		power: 				3,
		armor: 				0,
		health: 			7,
		abilities: 			{run_away: 1, strike: 1, plunder: 5, scavenge: 10, empower_ally: 10},
		hero_version: 			{
			theme: 				['subtype_rogue','plunder_ability','summon_artifact_ability','artifact_death_proc_ability'],
			not_theme: 			['subtype_mage','subtype_warrior','subtype_witch','poison_ability','burn_ability','no_power_creature','subtype_villager','type_structure'],
			power: 				2,
			armor: 				0,
			health: 			40,
			abilities: 			{strike_unit: 1, plunder: 5, scavenge_hv: 1, empower_ally: 5},
		},
		quote: '\"Crew, it is time to get the booty!\"',
	},
	pirate_seer:{
		name: 				'pirate seer',
		type: 				'creature',
		subtypes: 			['human','rogue','cleric'],
		color: 				['colorless'],
		theme: 				[],
		craft_theme: 		[],
		pick_chance: 		1,
		time: 				1,
		image: 				'cards/pirate_seer.jpg',
		image_position: 	'top',
		power: 				1,
		armor: 				0,
		health: 			5,
		abilities: 			{strike: 1, plunder: 7, doom: 1},
		hero_version: 			{
			theme: 				['plunder_ability','subtype_cleric','doom_ability'],
			not_theme: 			['subtype_mage','subtype_warrior','subtype_witch','poison_ability','burn_ability','ally_creature_death_proc_ability'],
			power: 				2,
			armor: 				0,
			health: 			40,
			abilities: 			{strike_unit: 1, plunder: 7, doom: 1},
		},
		quote: '\"I will show you where the booty is.\"',
	},
	plague_bringer:{
		name: 				'plague bringer',
		type: 				'creature',
		subtypes: 			['human','witch'],
		color: 				['colorless'],
		theme: 				[],
		craft_theme: 		[],
		pick_chance: 		1,
		time: 				1,
		image: 				'cards/plague_bringer.jpg',
		image_position: 	'top',
		power: 				1,
		armor: 				0,
		health: 			5,
		abilities: 			{poisonous_entry: 1, strike: 1},
		hero_version: 			{
			theme: 				['poison_ability','enemy_unit_card_played_proc_ability'],
			not_theme: 			['type_structure','burn_ability','doom_ability','subtype_insect','movement_ability','damaging_hero'],
			power: 				2,
			armor: 				0,
			health: 			40,
			abilities: 			{strike_unit: 1, poison_arrivals: 1},
		},
		quote: '\"She will bring the plague.\"',
	},
	plague_skeleton:{
		name: 				'plague skeleton',
		type: 				'creature',
		subtypes: 			['undead'],
		color: 				['colorless'],
		theme: 				['resurrect_ability'],
		craft_theme: 		[],
		pick_chance: 		1,
		time: 				1,
		image: 				'cards/plague_skeleton.jpg',
		image_position: 	'top',
		power: 				1,
		armor: 				0,
		health: 			1,
		abilities: 			{strike: 1, venom: 1, gain_resurrect_charge: 1, undead: 1},
		hero_version: 			{
			theme: 				['resurrect_ability','poison_ability','ally_creature_death_proc_ability'],
			not_theme: 			['type_structure','evade_ability','movement_ability','burn_ability','curse_ability','doom_ability'],
			power: 				2,
			armor: 				0,
			health: 			40,
			abilities: 			{strike_unit: 1, venom: 1, gain_resurrect_charge: 1, undead: 1},
		},
		quote: '\"After the plague ended, they started it anew.\"',
	},
	plagued_swamp:{
		name: 				'plagued swamp',
		type: 				'structure',
		subtypes: 			['area'],
		color: 				['colorless'],
		theme: 				[],
		craft_theme: 		[],
		pick_chance: 		1,
		time: 				1,
		image: 				'cards/plagued_swamp.jpg',
		power: 				false,
		armor: 				0,
		health: 			5,
		abilities: 			{weaken: 1, poison: 1},
		hero_version: 			{
			theme: 				['poison_ability','weaken_ability','grant_regeneration_ability'],
			not_theme: 			['burn_ability','doom_ability','subtype_insect','movement_ability','damaging_hero','subtype_human','empower_hero_ability'],
			power: 				false,
			armor: 				0,
			health: 			40,
			abilities: 			{weaken: 1, poison: 1, poison_arrivals: 1},
		},
		quote: '\"Do not venture there.\"',
	},
	plaguefire:{
		name: 				'plaguefire',
		type: 				'spell',
		subtypes: 			['tactic'],
		color: 				['colorless'],
		theme: 				['aoe'],
		needs_theme: 		[],
		craft_theme: 		[],
		pick_chance: 		1,
		time: 				1,
		image: 				'cards/plaguefire.jpg',
		power: 				false,
		armor: 				0,
		health: 			false,
		abilities: 			{fire_blast: 1, ignites: 1, venom: 1},
		quote: '\"The flames kept burning, even after they had been put out.\"',
		max_in_deck: 		1,
	},
	plaguefire_bot:{
		name: 				'plaguefire bot',
		type: 				'structure',
		subtypes: 			['automaton'],
		color: 				['colorless'],
		theme: 				[],
		not_theme: 			['type_creature'],
		needs_theme: 		[],
		craft_theme: 		[],
		pick_chance: 		1,
		time: 				1,
		image: 				'cards/plaguefire_bot.jpg',
		image_position: 	'top',
		power: 				2,
		armor: 				0,
		health: 			6,
		abilities: 			{strike: 1, ignites: 1, venom: 1},
		hero_version: 			{
			theme: 				['subtype_automaton','burn_ability','poison_ability','repairing_ability'],
			not_theme: 			['subtype_gear','subtype_plant','curse_ability','doom_ability','subtype_animal','subtype_undead','subtype_fungus','sacrifice_ally_ability','damaging_hero','projectile_ability','subtype_witch','kill_proc_ability','empower_hero_ability','cleanse_ally_ability','active_healing_ability','subtype_rogue'],
			power: 				2,
			armor: 				0,
			health: 			40,
			abilities: 			{strike_unit: 1, ignites: 1, venom: 1},
		},
		quote: '\"Once the war started, Lucia needed something that would end it.\"',
	},
	plaguefire_guard:{
		name: 				'plaguefire guard',
		type: 				'creature',
		subtypes: 			['human','warrior'],
		color: 				['colorless'],
		theme: 				[],
		craft_theme: 		[],
		pick_chance: 		1,
		time: 				1,
		image: 				'cards/plaguefire_guard.jpg',
		image_position: 	'top',
		power: 				2,
		armor: 				0,
		health: 			6,
		abilities: 			{strike: 1, burning_aura: 1, poison_aura: 1, guard: 1},
		hero_version: 			{
			theme: 				['receive_damage_proc_ability','ally_takes_damage_proc_ability','burn_ability','poison_ability'],
			not_theme: 			['empower_ally_ability','thorns_ability','stun_ability','weaken_ability','enrage_ability','doom_ability','curse_ability','damaging_hero','ally_hero_damaged_proc_ability','type_structure','subtype_rogue','one_health_creature','run_away_ability','subtype_witch','projectile_ability','subtype_undead','subtype_mage','fear_ability','sacrifice_ally_ability'],
			power: 				1,
			armor: 				0,
			health: 			40,
			abilities: 			{strike_unit: 1, ignites: 1, venom: 1, allies_guard: 1},
		},
		quote: '\"We will defend our hero with burning poison.\"',
	},
	plant_explosives:{
		name: 				'plant explosives',
		type: 				'spell',
		subtypes: 			['tactic'],
		color: 				['colorless'],
		theme: 				['ally_creature_death_proc_ability','aoe','dealt_damage_proc_ability'],
		not_theme: 			['subtype_animal'],
		craft_theme: 		[],
		pick_chance: 		1,
		time: 				1,
		image: 				'cards/plant_explosives.jpg',
		image_position: 	'right',
		power: 				false,
		armor: 				0,
		health: 			false,
		abilities: 			{grant_explode: 1, echo: 1},
		quote: '\"Now we wait...\"',
	},
	plasma_strike:{
		name: 				'plasma strike',
		type: 				'spell',
		subtypes: 			['arcane'],
		color: 				['colorless'],
		theme: 				['aoe'],
		needs_theme: 		[],
		craft_theme: 		[],
		pick_chance: 		1,
		time: 				1,
		image: 				'cards/plasma_strike.jpg',
		power: 				false,
		armor: 				0,
		health: 			false,
		abilities: 			{fire_blast: 5, withering_touch: 1},
		quote: '\"The heat was so intense. It left nothing but ashes.\"',
		max_in_deck: 		1,
	},
	poison_gas:{
		name: 				'poison gas',
		type: 				'spell',
		subtypes: 			['ritual'],
		color: 				['colorless'],
		theme: 				['poison_ability','aoe'],
		craft_theme: 		[],
		pick_chance: 		1,
		time: 				1,
		image: 				'cards/poison_gas.jpg',
		power: 				false,
		armor: 				0,
		health: 			false,
		abilities: 			{poison_all: 3},
		quote: '\"What is that smell?\"',
		max_in_deck: 		1,
	},
	poison_guard:{
		name: 				'poison guard',
		type: 				'creature',
		subtypes: 			['human','warrior'],
		color: 				['colorless'],
		theme: 				[],
		craft_theme: 		[],
		pick_chance: 		1,
		time: 				1,
		image: 				'cards/poison_guard.jpg',
		image_position: 	'top right',
		power: 				1,
		armor: 				0,
		health: 			5,
		abilities: 			{strike: 1, poison_aura: 1, guard: 1},
		hero_version: 			{
			theme: 				['receive_damage_proc_ability','ally_takes_damage_proc_ability','poison_ability'],
			not_theme: 			['doom_ability','burn_ability','curse_ability','damaging_hero','ally_hero_damaged_proc_ability','type_structure','subtype_rogue','one_health_creature','run_away_ability','subtype_witch','projectile_ability','subtype_undead','subtype_mage','fear_ability'],
			power: 				2,
			armor: 				0,
			health: 			40,
			abilities: 			{strike_unit: 1, venom: 1, allies_guard: 1},
		},
		quote: '\"We will defend our hero with poison.\"',
	},
	poison_lobber:{
		name: 				'poison lobber',
		type: 				'creature',
		subtypes: 			['human','villager'],
		color: 				['colorless'],
		theme: 				['subtype_archer'],
		craft_theme: 		[],
		pick_chance: 		1,
		time: 				1,
		image: 				'cards/poison_lobber.jpg',
		image_position: 	'top',
		power: 				1,
		armor: 				0,
		health: 			4,
		abilities: 			{shoot: 1, venom: 1},
		hero_version: 			{
			theme: 				['poison_ability'],
			not_theme: 			[],
			power: 				2,
			armor: 				0,
			health: 			40,
			abilities: 			{shoot_unit: 1, venom: 1},
		},
		quote: '\"Here, catch!\"',
	},
	poison_witch:{
		name: 				'poison witch',
		type: 				'creature',
		subtypes: 			['human','witch'],
		color: 				['colorless'],
		theme: 				[],
		craft_theme: 		[],
		pick_chance: 		1,
		time: 				1,
		image: 				'cards/poison_witch.jpg',
		image_position: 	'top',
		power: 				1,
		armor: 				0,
		health: 			5,
		abilities: 			{curse: 1, strike: 1, poison: 1},
		hero_version: 			{
			theme: 				['curse_ability','poison_ability'],
			not_theme: 			['subtype_rogue','type_structure','burn_ability','doom_ability','subtype_archer','subtype_insect'],
			power: 				1,
			armor: 				0,
			health: 			40,
			abilities: 			{curse: 1, strike_unit: 1, poison: 1},
		},
		quote: '\"She uses dark poison.\"',
	},
	poisonmonger:{
		name: 				'poisonmonger',
		type: 				'creature',
		subtypes: 			['human','villager'],
		color: 				['colorless'],
		theme: 				['damaging_hero','arcane_bolts_ability','dealt_damage_proc_ability'],
		craft_theme: 		[],
		pick_chance: 		1,
		time: 				1,
		image: 				'cards/poisonmonger.jpg',
		image_position: 	'top',
		power: 				1,
		armor: 				0,
		health: 			4,
		abilities: 			{strike: 1, venomous_allies: 2},
		hero_version: 			{
			theme: 				['dealt_damage_proc_ability','projectile_ability','poison_ability'],
			not_theme: 			['burn_ability','empower_any_ability','doom_ability','curse_ability','weaken_ability','break_ability','wither_ability','subtype_undead','type_structure','fragile_ability','subtype_animal','subtype_rogue'],
			power: 				2,
			armor: 				0,
			health: 			40,
			abilities: 			{strike_unit: 1, venomous_allies: 2},
		},
		quote: '\"Poison for sale!\"',
	},
	poisonous_gravestone:{
		name: 				'poisonous gravestone',
		type: 				'artifact',
		subtypes: 			['trinket'],
		color: 				['colorless'],
		theme: 				[],
		needs_theme: 		['ally_creature_death_proc_ability'],
		not_theme: 			['type_structure'],
		craft_theme: 		[],
		pick_chance: 		1,
		time: 				1,
		image: 				'cards/poisonous_gravestone.jpg',
		power: 				false,
		armor: 				0,
		health: 			false,
		abilities: 			{poisonous_deaths: 1},
		quote: '\"It poisons your soul.\"',
		max_in_deck: 		2,
	},
	poisonous_shield:{
		name: 				'poisonous shield',
		type: 				'artifact',
		subtypes: 			['gear'],
		color: 				['colorless'],
		theme: 				[],
		needs_theme: 		['poison_ability','ally_hero_damaged_proc_ability'],
		not_theme: 			[],
		craft_theme: 		[],
		pick_chance: 		1,
		time: 				1,
		image: 				'cards/poisonous_shield.jpg',
		power: 				false,
		armor: 				0,
		health: 			false,
		abilities: 			{fortify_hero: 1, poisonous_hero: 1},
		quote: '\"Either they do not touch you, or they will touch you for the last time.\"',
		max_in_deck: 		1,
	},
	porcupine:{
		name: 				'porcupine',
		type: 				'creature',
		subtypes: 			['animal','carnivore'],
		color: 				['colorless'],
		theme: 				[],
		craft_theme: 		[],
		pick_chance: 		1,
		time: 				1,
		image: 				'cards/porcupine.jpg',
		image_position: 	'left',
		power: 				2,
		armor: 				0,
		health: 			6,
		abilities: 			{strike: 1, thorns: 2},
		hero_version: 			{
			theme: 				['buff_hero_ability','receive_damage_proc_ability','heal_hero_ability'],
			not_theme: 			['burn_ability','subtype_witch','doom_ability','fortify_ability','fear_ability','subtype_potion','subtype_human','sacrifice_ally_ability','type_structure'],
			power: 				2,
			armor: 				0,
			health: 			40,
			abilities: 			{strike_unit: 1, thorns: 1},
		},
		quote: '\"Big and prickly.\"',
	},
	postulant:{
		name: 				'postulant',
		type: 				'creature',
		subtypes: 			['human','cleric'],
		color: 				['colorless'],
		theme: 				[],
		craft_theme: 		[],
		pick_chance: 		1,
		time: 				1,
		image: 				'cards/postulant.jpg',
		image_position: 	'top',
		power: 				1,
		armor: 				0,
		health: 			4,
		abilities: 			{strike: 1, cleansing_entry: 2},
		hero_version: 			{
			theme: 				['subtype_cleric','on_play_proc_ability','retreat_ability','ally_unit_card_played_proc_ability'],
			not_theme: 			['subtype_rogue','burn_ability','bolster_ally_ability','ally_creature_death_proc_ability','one_health_creature','subtype_fungus','subtype_animal','movement_ability','slow_unit'],
			power: 				2,
			armor: 				0,
			health: 			40,
			abilities: 			{strike_unit: 1, cleanse: 1},
		},
		quote: '\"I will do what I can to help.\"',
		max_in_deck: 		2,
	},
	power_potion:{
		name: 				'power potion',
		type: 				'artifact',
		subtypes: 			['potion'],
		color: 				['colorless'],
		theme: 				[],
		needs_theme: 		['damaging_hero','empower_hero_ability'],
		not_theme: 			[],
		craft_theme: 		[],
		pick_chance: 		1,
		time: 				1,
		image: 				'cards/power_potion.jpg',
		power: 				false,
		armor: 				0,
		health: 			false,
		abilities: 			{empower_hero: 2, limited_uses: 2},
		quote: '\"Can you feel the power?!\"',
		max_in_deck: 		1,
	},
	power_training:{
		name: 				'power training',
		type: 				'spell',
		subtypes: 			['tactic'],
		color: 				['colorless'],
		theme: 				['subtype_warrior'],
		not_theme: 			[],
		craft_theme: 		[],
		pick_chance: 		1,
		time: 				1,
		image: 				'cards/power_training.jpg',
		image_position: 	'top',
		power: 				false,
		armor: 				0,
		health: 			false,
		abilities: 			{empower_ally: 10, echo: 1, righthand: 1},
		quote: '\"Get ready to punch something!\"',
		max_in_deck: 1,
	},
	protective_bubble:{
		name: 				'protective bubble',
		type: 				'spell',
		subtypes: 			['ritual'],
		color: 				['colorless'],
		theme: 				[],
		craft_theme: 		[],
		pick_chance: 		1,
		time: 				1,
		image: 				'cards/protective_bubble.jpg',
		power: 				false,
		armor: 				0,
		health: 			false,
		abilities: 			{fortify: 1, echo: 1, righthand: 1},
		quote: '\"It will keep you safe.\"',
		max_in_deck: 		1,
	},
	pure_mage:{
		name: 				'pure mage',
		type: 				'creature',
		subtypes: 			['human','mage'],
		color: 				['colorless'],
		theme: 				[],
		needs_theme: 		[],
		craft_theme: 		[],
		pick_chance: 		1,
		time: 				1,
		image: 				'cards/pure_mage.jpg',
		image_position: 	'top',
		power: 				false,
		armor: 				0,
		health: 			5,
		abilities: 			{arcane_bolt: 1, cleanse: 1},
		hero_version: 			{
			theme: 				['arcane_bolts_ability','subtype_arcane'],
			not_theme: 			['type_structure','movement_ability','empower_hero_ability'],
			power: 				false,
			armor: 				0,
			health: 			40,
			abilities: 			{arcane_bolt: 2, cleanse: 1},
		},
		quote: '\"The purest form of magic.\"',
	},
	pure_potion:{
		name: 				'pure potion',
		type: 				'artifact',
		subtypes: 			['potion'],
		color: 				['colorless'],
		theme: 				[],
		needs_theme: 		[],
		not_theme: 			[],
		craft_theme: 		[],
		pick_chance: 		1,
		time: 				1,
		image: 				'cards/pure_potion.jpg',
		power: 				false,
		armor: 				0,
		health: 			false,
		abilities: 			{cleanse_hero: 3, limited_uses: 2},
		quote: '\"Made with the water from a crystal spring.\"',
		max_in_deck: 		1,
	},
	pygmy_elephant:{
		name: 				'pygmy elephant',
		type: 				'creature',
		subtypes: 			['animal','trunked'],
		color: 				['colorless'],
		theme: 				[],
		craft_theme: 		[],
		pick_chance: 		1,
		time: 				1,
		image: 				'cards/pygmy_elephant.jpg',
		image_position: 	'bottom',
		power: 				1,
		armor: 				0,
		health: 			5,
		abilities: 			{strike: 1, trample: 1, enrage: 5},
		hero_version: 			{
			theme: 				['subtype_trunked','heal_hero_ability','empower_hero_ability','charge_ability'],
			not_theme: 			['burn_ability','fragile_ability','fear_ability','break_ability'],
			power: 				2,
			armor: 				0,
			health: 			40,
			abilities: 			{strike_unit: 1, trample: 1},
		},
		quote: '\"It might be small, but it can still do a lot!\"',
	},
	pyro_gecko:{
		name: 				'pyro gecko',
		type: 				'creature',
		subtypes: 			['animal','lizard'],
		color: 				['colorless'],
		theme: 				[],
		needs_theme: 		[],
		craft_theme: 		[],
		pick_chance: 		1,
		time: 				1,
		image: 				'cards/pyro_gecko.jpg',
		image_position: 	'top right',
		power: 				1,
		armor: 				0,
		health: 			4,
		abilities: 			{strike: 1, fire_breathing: 1},
		hero_version: 			{
			theme: 				['subtype_lizard','burn_ability'],
			not_theme: 			['dealt_damage_proc_ability','damaging_hero'],
			power: 				2,
			armor: 				0,
			health: 			40,
			abilities: 			{strike_unit: 1, fire_breathing_hv: 1},
		},
		quote: '\"Cute, until it opens its mouth.\"',
	},
	pyromaniac:{
		name: 				'pyromaniac',
		type: 				'creature',
		subtypes: 			['human','rogue'],
		color: 				['colorless'],
		theme: 				['burn_ability'],
		needs_theme: 		['burn_ability'],
		craft_theme: 		[],
		pick_chance: 		1,
		time: 				1,
		image: 				'cards/pyromaniac.jpg',
		image_position: 	'top',
		power: 				1,
		armor: 				0,
		health: 			5,
		abilities: 			{empowering_fire: 1, strike: 1},
		hero_version: 			{
			theme: 				['burn_ability'],
			not_theme: 			['damaging_hero','empower_hero_ability','receive_damage_proc_ability','ally_hero_damaged_proc_ability','one_health_creature'],
			power: 				2,
			armor: 				0,
			health: 			40,
			abilities: 			{empowering_fire: 1, strike_unit: 1},
		},
		quote: '\"Bask in the glorious fire!\"',
	},
	pyrosaur:{
		name: 				'pyrosaur',
		type: 				'creature',
		subtypes: 			['animal','lizard'],
		color: 				['colorless'],
		theme: 				[],
		needs_theme: 		[],
		craft_theme: 		[],
		pick_chance: 		1,
		time: 				1,
		image: 				'cards/pyrosaur.jpg',
		image_position: 	'top',
		power: 				1,
		armor: 				0,
		health: 			6,
		abilities: 			{fire_breathing: 2, empowering_fire: 1, strike: 1},
		hero_version: 			{
			theme: 				['burn_ability','subtype_lizard'],
			not_theme: 			['damaging_hero','empower_hero_ability','empower_ally_ability','one_health_creature'],
			power: 				2,
			armor: 				0,
			health: 			40,
			abilities: 			{strike_unit: 1, fire_breathing_hv: 1},
		},
		quote: '\"It likes its meat well done.\"',
	},
	pyrotechnics:{
		name: 				'pyrotechnics',
		type: 				'spell',
		subtypes: 			['ritual'],
		color: 				['colorless'],
		theme: 				['aoe'],
		not_theme: 			[],
		craft_theme: 		[],
		pick_chance: 		1,
		time: 				1,
		image: 				'cards/pyrotechnics.jpg',
		image_position: 	'top',
		power: 				false,
		armor: 				0,
		health: 			false,
		abilities: 			{burn: 1, conflagrate: 1, go_again: 5},
		quote: '\"Let it spread!\"',
		max_in_deck: 		1,
	},
	queen_bee:{
		name: 				'queen bee',
		type: 				'creature',
		subtypes: 			['animal','insect'],
		color: 				['colorless'],
		theme: 				[],
		needs_theme: 		[],
		not_theme: 			['sacrifice_ally_ability'],
		craft_theme: 		[],
		pick_chance: 		1,
		time: 				1,
		image: 				'cards/bee_queen.jpg',
		power: 				1,
		armor: 				0,
		health: 			1,
		abilities: 			{strike: 1, summon_bee: 5, flying: 5},
		hero_version: 			{
			theme: 				['subtype_insect','ally_creature_death_proc_ability','ally_creature_card_played_proc_ability'],
			not_theme: 			['sacrifice_ally_ability','subtype_human','grant_stealth_ability','ally_hero_damaged_proc_ability','enemy_damaged_by_hero_proc_ability','subtype_undead','subtype_arcane'],
			power: 				1,
			armor: 				0,
			health: 			40,
			abilities: 			{strike_unit: 1, summon_bee: 3, flying: 5},
		},
		quote: '\"Do you hear something buzzing?\"',
	},
	quiver:{
		name: 				'quiver',
		type: 				'artifact',
		subtypes: 			['gear'],
		color: 				['colorless'],
		theme: 				['subtype_archer','enemy_played'],
		not_theme: 			[],
		craft_theme: 		[],
		pick_chance: 		1,
		time: 				1,
		image: 				'cards/quiver.jpg',
		power: 				false,
		armor: 				0,
		health: 			false,
		abilities: 			{shoot_arrivals: 5},
		quote: '\"Plenty of arrows left.\"',
	},
	raging_bear:{
		name: 				'raging bear',
		type: 				'creature',
		subtypes: 			['animal','carnivore'],
		color: 				['colorless'],
		theme: 				[],
		not_theme: 			[],
		craft_theme: 		[],
		pick_chance: 		1,
		time: 				1,
		image: 				'cards/raging_bear.jpg',
		power: 				3,
		armor: 				0,
		health: 			6,
		abilities: 			{strike: 1, adrenaline: 5, enrage: 5},
		hero_version: 			{
			theme: 				['subtype_carnivore','enrage_ability','adrenaline_ability','heal_hero_ability','kill_proc_ability'],
			not_theme: 			['echo_ability','arcane_bolts_ability','seek_ability','guard_ability','destroy_ability','subtype_human','subtype_undead'],
			power: 				2,
			armor: 				0,
			health: 			40,
			abilities: 			{strike_unit: 1, adrenaline_hv: 1, enrage_hv: 8},
		},
		quote: '\"Do not poke the bear!\"',
	},
	rampaging_giant:{
		name: 				'rampaging giant',
		type: 				'creature',
		subtypes: 			['giant'],
		color: 				['colorless'],
		theme: 				[],
		craft_theme: 		[],
		pick_chance: 		1,
		time: 				1,
		image: 				'cards/rampaging_giant.jpg',
		image_position: 	'top',
		power: 				3,
		armor: 				0,
		health: 			10,
		abilities: 			{destroy_on_play: 1, strike: 1, adrenaline: 10, minimum_enemies: 1},
		hero_version: 			{
			theme: 				['heal_hero_ability','empower_hero_ability','kill_proc_ability'],
			not_theme: 			['burn_ability','fragile_ability','fear_ability','break_ability','ally_hero_damaged_proc_ability'],
			power: 				2,
			armor: 				0,
			health: 			40,
			abilities: 			{strike_unit: 1, adrenaline_hv: 5},
		},
		quote: '\"He leaves a trail of destruction.\"',
	},
	rascal:{
		name: 				'rascal',
		type: 				'creature',
		subtypes: 			['human','rogue'],
		color: 				['colorless'],
		theme: 				[],
		needs_theme: 		[],
		craft_theme: 		[],
		pick_chance: 		1,
		time: 				1,
		image: 				'cards/rascal.jpg',
		image_position: 	'top',
		power: 				1,
		armor: 				0,
		health: 			3,
		abilities: 			{seek_enemy: 1, strike: 1, coward: 1},
		hero_version: 			{
			theme: 				['subtype_rogue','on_play_proc_ability','ally_unit_card_played_proc_ability','evading_hero'],
			not_theme: 			['run_away_ability','arcane_bolts_ability','subtype_warrior','subtype_cleric','subtype_undead','type_structure','slow_unit','one_health_creature'],
			power: 				1,
			armor: 				0,
			health: 			40,
			abilities: 			{strike_unit: 1, evade: 5, unsummon_ally: 1},
		},
		quote: '\"Haha! Got you!\"',
	},
	recall_stone:{
		name: 				'recall stone',
		type: 				'artifact',
		subtypes: 			['trinket'],
		color: 				['colorless'],
		theme: 				['type_creature'],
		craft_theme: 		[],
		pick_chance: 		1,
		time: 				1,
		image: 				'cards/recall_stone.jpg',
		power: 				false,
		armor: 				0,
		health: 			false,
		abilities: 			{unsummon_ally: 1},
		quote: '\"If you ever feel weary, just come back home.\"',
		max_in_deck: 		2,
	},
	recruitment_angel:{
		name: 				'recruitment angel',
		type: 				'creature',
		subtypes: 			['angel'],
		color: 				['colorless'],
		theme: 				['subtype_human'],
		craft_theme: 		[],
		pick_chance: 		1,
		time: 				1,
		image: 				'cards/recruitment_angel.jpg',
		power: 				1,
		armor: 				0,
		health: 			5,
		abilities: 			{bring_human: 1, strike: 1, flying: 5},
		hero_version: 			{
			theme: 				['type_add_card_to_deck_ability','draw_cards_ability'],
			power: 				1,
			armor: 				0,
			health: 			40,
			abilities: 			{strike_unit: 1, hasten: 1, flying: 5},
		},
		quote: '\"Rejoice, mortal. Your sons have served the Great War in death. Now, your daughters shall do the same.\"<br/><br/>Credit: Pyrothecat',
	},
	relic_of_smoke:{
		name: 				'relic of smoke',
		type: 				'artifact',
		subtypes: 			['trinket'],
		color: 				['colorless'],
		theme: 				['flying_ability','evade_ability','evading_hero'],
		needs_theme: 		['flying_ability','evade_ability','evading_hero'],
		not_theme: 			[],
		craft_theme: 		[],
		pick_chance: 		1,
		time: 				1,
		image: 				'cards/relic_of_smoke.jpg',
		power: 				false,
		armor: 				0,
		health: 			false,
		abilities: 			{healing_evasion: 3},
		quote: '\"Once held by the saint of hidden things.\"',
		max_in_deck: 		2,
	},
	riot:{
		name: 				'riot',
		type: 				'spell',
		subtypes: 			['ritual'],
		color: 				['colorless'],
		theme: 				['subtype_villager','aoe'],
		craft_theme: 		[],
		pick_chance: 		1,
		time: 				1,
		image: 				'cards/riot.jpg',
		image_position: 	'bottom',
		power: 				false,
		armor: 				0,
		health: 			false,
		abilities: 			{encourage_all: 3, minimum_allies: 5, righthand: 1},
		quote: '\"We have had enough!\"',
		max_in_deck: 		1,
	},
	rock_biter:{
		name: 				'rock biter',
		type: 				'creature',
		subtypes: 			['animal'],
		color: 				['colorless'],
		theme: 				['type_structure'],
		needs_theme: 		['type_structure','structure_death_proc_ability'],
		not_theme: 			[],
		craft_theme: 		[],
		pick_chance: 		1,
		time: 				1,
		image: 				'cards/rock_biter.jpg',
		power: 				1,
		armor: 				0,
		health: 			4,
		abilities: 			{empowering_structures: 1, strike: 1, demolish: 1, scavenge: 5},
		hero_version: 			{
			theme: 				['type_structure','summon_structure_ability','summon_artifact_ability'],
			not_theme: 			['move_ally_to_hand_ability','summon_creature_ability','subtype_tower','subtype_fortress','empower_ally_ability','subtype_food','subtype_potion','fear_ability'],
			power: 				1,
			armor: 				0,
			health: 			40,
			abilities: 			{empowering_structures: 1, strike_unit: 1, demolish: 1, scavenge_hv: 1},
		},
		quote: '\"It feels at home underground.\"',
	},
	rogue:{
		name: 				'rogue',
		type: 				'creature',
		subtypes: 			['human','rogue'],
		color: 				['colorless'],
		theme: 				[],
		craft_theme: 		[],
		pick_chance: 		1,
		time: 				1,
		image: 				'cards/rogue.jpg',
		image_position: 	'top',
		power: 				1,
		armor: 				0,
		health: 			5,
		abilities: 			{strike: 1, evade: 3},
		hero_version: 			{
			theme: 				['subtype_rogue','buff_hero_ability'],
			not_theme: 			['subtype_warrior','type_structure'],
			power: 				2,
			armor: 				0,
			health: 			40,
			abilities: 			{strike_unit: 1, evade: 3},
		},
		quote: '\"Quick on his feet.\"',
	},
	root_monster:{
		name: 				'root monster',
		type: 				'creature',
		subtypes: 			['plant'],
		color: 				['colorless'],
		theme: 				[],
		craft_theme: 		[],
		pick_chance: 		1,
		time: 				1,
		image: 				'cards/root_monster.jpg',
		image_position: 	'top',
		power: 				2,
		armor: 				0,
		health: 			8,
		abilities: 			{strike: 1, fearful_aura: 1, regenerates: 1},
		hero_version: 			{
			theme: 				['subtype_plant','charge_ability','grant_regeneration_ability','ally_hero_damaged_proc_ability'],
			not_theme: 			['add_artifact_card_to_deck_ability','fear_ability','fragile_ability','doom_ability','curse_ability','poison_ability','thorns_ability','stun_ability'],
			power: 				2,
			armor: 				0,
			health: 			40,
			abilities: 			{strike_unit: 1, fearful_hero: 3, regenerates: 1},
		},
		quote: '\"Deep in the jungle there are horrors you wish you had never seen.\"',
	},
	royal_soldier:{
		name: 				'royal soldier',
		type: 				'creature',
		subtypes: 			['human','warrior'],
		color: 				['colorless'],
		theme: 				[],
		craft_theme: 		[],
		pick_chance: 		1,
		time: 				1,
		image: 				'cards/royal_soldier.jpg',
		image_position: 	'top',
		power: 				2,
		armor: 				0,
		health: 			5,
		abilities: 			{strike: 1, restore: 1, plated: 1},
		hero_version: 			{
			theme: 				['heal_hero_ability','subtype_warrior'],
			not_theme: 			['curse_ability','poison_ability','doom_ability','burn_ability','fortify_ability','weaken_ability','fragile_ability'],
			power: 				2,
			armor: 				0,
			health: 			40,
			abilities: 			{strike_unit: 1, restore: 1, plated: 1},
		},
		quote: '\"They serve the queen.\"',
	},
	rune_of_power:{
		name: 				'rune of power',
		type: 				'artifact',
		subtypes: 			['rune'],
		color: 				['colorless'],
		theme: 				['subtype_warrior','artifact_death_proc_ability'],
		not_theme: 			['subtype_mage','arcane_bolts_ability'],
		craft_theme: 		[],
		pick_chance: 		1,
		time: 				1,
		image: 				'cards/rune_of_power.jpg',
		power: 				false,
		armor: 				0,
		health: 			false,
		abilities: 			{empower_all: 1, limited_uses: 10},
		quote: '\"It holds powerful energy.\"',
		max_in_deck: 		1,
	},
	rune_of_vines:{
		name: 				'rune of vines',
		type: 				'artifact',
		subtypes: 			['rune','plant'],
		color: 				['colorless'],
		theme: 				[],
		not_theme: 			[],
		craft_theme: 		[],
		pick_chance: 		1,
		time: 				1,
		image: 				'cards/rune_of_vines.jpg',
		power: 				false,
		armor: 				0,
		health: 			false,
		abilities: 			{final_poison_all: 2, final_stun_all: 1, fragile: 100},
		quote: '\"A dangerous rune indeed.\"',
		max_in_deck: 		1,
	},
	runner:{
		name: 				'runner',
		type: 				'creature',
		subtypes: 			['human','villager'],
		color: 				['colorless'],
		theme: 				[],
		craft_theme: 		[],
		pick_chance: 		1,
		time: 				1,
		image: 				'cards/runner.jpg',
		power: 				1,
		armor: 				0,
		health: 			4,
		abilities: 			{run_away: 1, strike: 1},
		hero_version: 			{
			theme: 				['charge_ability','subtype_villager'],
			not_theme: 			['empower_hero_ability','subtype_undead','subtype_fungus','type_structure','summon_structure_ability','subtype_warrior'],
			power: 				2,
			armor: 				0,
			health: 			40,
			abilities: 			{strike_unit: 1, ally_runs_away: 2},
		},
		quote: '\"Get out of the way!\"',
	},
	rusty_glasses:{
		name: 				'rusty glasses',
		type: 				'artifact',
		subtypes: 			['trinket'],
		color: 				['colorless'],
		theme: 				['draw_cards_ability'],
		needs_theme: 		['draw_cards_ability','reclaim_ability','fragile_ability'],
		not_theme: 			[],
		craft_theme: 		[],
		pick_chance: 		1,
		time: 				1,
		image: 				'cards/rusty_glasses.jpg',
		power: 				false,
		armor: 				0,
		health: 			false,
		abilities: 			{reclaim: 5, final_draw: 1, fragile: 100},
		quote: '\"Once use by the librarians of Thull, those glasses were used for important research.\"',
		max_in_deck: 		2,
	},
	rusty_shield:{
		name: 				'rusty shield',
		type: 				'artifact',
		subtypes: 			['gear'],
		color: 				['colorless'],
		theme: 				['fragile_ability','artifact_death_proc_ability'],
		needs_theme: 		['fragile_ability','artifact_death_proc_ability'],
		craft_theme: 		[],
		pick_chance: 		1,
		time: 				1,
		image: 				'cards/rusty_shield.jpg',
		power: 				false,
		armor: 				0,
		health: 			false,
		abilities: 			{fortify_hero: 4, fragile: 100},
		quote: '\"My brother gave his life in the Great War. This shield is all I have left - but when I hold it, it\'s like he\'s still protecting me.\"<br/><br/>Credit: Pyrothecat',
		max_in_deck: 		1,
	},
	sandstorm:{
		name: 				'sandstorm',
		type: 				'spell',
		subtypes: 			['weather'],
		color: 				['colorless'],
		theme: 				['aoe'],
		not_theme: 			[],
		craft_theme: 		[],
		pick_chance: 		1,
		time: 				1,
		image: 				'cards/sandstorm.jpg',
		power: 				false,
		armor: 				0,
		health: 			false,
		abilities: 			{earth_blast: 1, echo: 1},
		quote: '\"Sometimes, all you can do is hold out and wait.\"',
		max_in_deck: 		1,
	},
	sapper:{
		name: 				'sapper',
		type: 				'creature',
		subtypes: 			['human','rogue'],
		color: 				['colorless'],
		theme: 				['aoe','structure_death_proc_ability','demolish_ability','explode_ability'],
		craft_theme: 		[],
		pick_chance: 		1,
		time: 				1,
		image: 				'cards/sapper.jpg',
		image_position: 	'top',
		power: 				1,
		armor: 				0,
		health: 			4,
		abilities: 			{strike: 1, lay_bomb: 3, coward: 1},
		hero_version: 			{
			theme: 				['subtype_rogue','structure_death_proc_ability','evading_hero'],
			not_theme: 			['subtype_warrior','one_health_creature'],
			power: 				1,
			armor: 				0,
			health: 			40,
			abilities: 			{strike_unit: 1, lay_bomb: 3, evade: 3},
		},
		quote: '\"I\'ll just leave this here...\"',
	},
	scamp:{
		name: 				'scamp',
		type: 				'creature',
		subtypes: 			['human','rogue'],
		color: 				['colorless'],
		theme: 				[],
		craft_theme: 		[],
		pick_chance: 		1,
		time: 				1,
		image: 				'cards/scamp.jpg',
		image_position: 	'right',
		power: 				1,
		armor: 				0,
		health: 			1,
		abilities: 			{strike: 1, evade: 5},
		hero_version: 			{
			theme: 				['subtype_rogue','buff_hero_ability','evading_hero'],
			not_theme: 			['subtype_warrior','type_structure','fortify_ability','empower_hero_ability'],
			power: 				2,
			armor: 				0,
			health: 			40,
			abilities: 			{strike_unit: 1, evade: 5},
		},
		quote: '\"You want it back? You will have to catch me first!\"',
	},
	scarecrow:{
		name: 				'scarecrow',
		type: 				'structure',
		subtypes: 			['wall'],
		color: 				['colorless'],
		theme: 				[],
		not_theme: 			[],
		craft_theme: 		[],
		pick_chance: 		1,
		time: 				1,
		image: 				'cards/scarecrow.jpg',
		image_position: 	'top',
		power: 				false,
		armor: 				0,
		health: 			5,
		abilities: 			{slow: 1, fearful_aura: 1, turn_cursed_scarecrow: 1},
		hero_version: 			{
			theme: 				['dealt_damage_to_hero_proc_ability','heal_hero_ability','slow_ability','hasten_ability'],
			not_theme: 			['empower_hero_ability','damaging_hero','kill_proc_ability'],
			power: 				false,
			armor: 				0,
			health: 			40,
			abilities: 			{slow: 1, fearful_hero: 4},
		},
		quote: '\"It scares away more then just crows.\"',
	},
	scared_witch:{
		name: 				'scared witch',
		type: 				'creature',
		subtypes: 			['human','witch'],
		color: 				['colorless'],
		theme: 				[],
		craft_theme: 		[],
		pick_chance: 		1,
		time: 				1,
		image: 				'cards/scared_witch.jpg',
		image_position: 	'top',
		power: 				1,
		armor: 				0,
		health: 			4,
		abilities: 			{curse: 1, strike: 1, coward: 1},
		hero_version: 			{
			theme: 				['subtype_witch','retreat_ability','on_play_proc_ability','ally_unit_card_played_proc_ability'],
			not_theme: 			['burn_ability','subtype_rogue','subtype_warrior','poison_ability','type_structure','subtype_fungus','fragile_ability','type_add_card_to_deck_ability','slow_unit'],
			power: 				1,
			armor: 				0,
			health: 			40,
			abilities: 			{curse: 1, strike_unit: 1, evade: 3},
		},
		quote: '\"Just because I cursed you does not mean you have to get angry.\"',
	},
	scary_scream:{
		name: 				'scary scream',
		type: 				'spell',
		subtypes: 			['ritual'],
		color: 				['colorless'],
		theme: 				['aoe'],
		not_theme: 			[],
		craft_theme: 		[],
		pick_chance: 		1,
		time: 				1,
		image: 				'cards/scary_scream.jpg',
		image_position: 	'top right',
		power: 				false,
		armor: 				0,
		health: 			false,
		abilities: 			{fear: 5, slow_all_on_act: 1},
		quote: '\"Did you hear that? Let\'s get out of here!\"',
	},
	scavenger:{
		name: 				'scavenger',
		type: 				'creature',
		subtypes: 			['human','villager'],
		color: 				['colorless'],
		theme: 				[],
		craft_theme: 		[],
		pick_chance: 		1,
		time: 				1,
		image: 				'cards/scavenger.jpg',
		image_position: 	'top right',
		power: 				1,
		armor: 				0,
		health: 			5,
		abilities: 			{strike: 1, scavenge: 10},
		hero_version: 			{
			theme: 				['add_artifact_card_to_deck_ability','summon_artifact_ability','artifact_death_proc_ability','summon_structure_ability'],
			power: 				2,
			armor: 				0,
			health: 			40,
			abilities: 			{strike_unit: 1, scavenge_hv: 2},
		},
		quote: '\"There is always something useful, if you look hard enough.\"',
	},
	scorpion:{
		name: 				'scorpion',
		type: 				'creature',
		subtypes: 			['animal','arachnid'],
		color: 				['colorless'],
		theme: 				[],
		craft_theme: 		[],
		pick_chance: 		1,
		time: 				1,
		image: 				'cards/scorpion.jpg',
		power: 				1,
		armor: 				0,
		health: 			3,
		abilities: 			{strike: 1, venom: 1, plated: 1},
		hero_version: 			{
			theme: 				['poison_ability','heal_hero_ability'],
			not_theme: 			['projectile_ability','subtype_warrior','subtype_rogue'],
			power: 				2,
			armor: 				0,
			health: 			40,
			abilities: 			{strike_unit: 1, venom: 1, plated: 1},
		},
		quote: '\"Check your boots before putting them on. You never know what crawled in there.\"',
	},
	scribe:{
		name: 				'scribe',
		type: 				'creature',
		subtypes: 			['human','clerk'],
		color: 				['colorless'],
		theme: 				[],
		craft_theme: 		[],
		pick_chance: 		1,
		time: 				1,
		image: 				'cards/scribe.jpg',
		image_position: 	'top',
		power: 				1,
		armor: 				0,
		health: 			5,
		abilities: 			{strike: 1, draw_cards: 10},
		hero_version: 			{
			theme: 				['reclaim_ability','draw_cards_ability','hasten_ability'],
			power: 				2,
			armor: 				0,
			health: 			40,
			abilities: 			{strike_unit: 1, draw_cards: 10},
		},
		quote: '\"Listen to her. She knows a lot.\"',
	},
	scythe:{
		name: 				'scythe',
		type: 				'artifact',
		subtypes: 			['gear'],
		color: 				['colorless'],
		theme: 				['subtype_villager'],
		needs_theme: 		[],
		not_theme: 			[],
		craft_theme: 		[],
		pick_chance: 		1,
		time: 				1,
		image: 				'cards/scythe.jpg',
		image_position: 	'top left',
		power: 				false,
		armor: 				0,
		health: 			false,
		abilities: 			{reap: 1},
		quote: '\"There is a time to sow and a time ro reap.\"',
		max_in_deck: 	1,
	},
	searing_beast:{
		name: 				'searing beast',
		type: 				'creature',
		subtypes: 			['animal'],
		color: 				['colorless'],
		theme: 				[],
		craft_theme: 		[],
		pick_chance: 		1,
		time: 				1,
		image: 				'cards/searing_beast.jpg',
		image_position: 	'right',
		power: 				3,
		armor: 				0,
		health: 			8,
		abilities: 			{burning_entry: 1, conflagrate: 1, strike: 1},
		hero_version: 			{
			theme: 				['burn_ability','buff_hero_ability'],
			not_theme: 			['kill_proc_ability','poison_ability','curse_ability','empower_hero_ability','empower_ally_ability','dealt_damage_proc_ability'],
			power: 				1,
			armor: 				0,
			health: 			40,
			abilities: 			{burn: 1, conflagrate: 1, strike_unit: 1},
		},
		quote: '\"When Mount Seanor erupted, many locals reported seeing giant flaming beasts.\"',
	},
	seer:{
		name: 				'seer',
		type: 				'creature',
		subtypes: 			['human','cleric'],
		color: 				['colorless'],
		theme: 				[],
		craft_theme: 		[],
		pick_chance: 		1,
		time: 				1,
		image: 				'cards/seer.jpg',
		image_position: 	'top',
		power: 				1,
		armor: 				0,
		health: 			5,
		abilities: 			{strike: 1, doom: 1},
		hero_version: 			{
			theme: 				['doom_ability','subtype_cleric'],
			not_theme: 			['subtype_witch','subtype_rogue'],
			power: 				2,
			armor: 				0,
			health: 			40,
			abilities: 			{strike_unit: 1, doom: 2},
		},
		quote: '\"She sees your fate.\"',
	},
	sentinel:{
		name: 				'sentinel',
		type: 				'creature',
		subtypes: 			['human','warrior'],
		color: 				['colorless'],
		theme: 				[],
		craft_theme: 		[],
		pick_chance: 		1,
		time: 				1,
		image: 				'cards/sentinel.jpg',
		image_position: 	'top',
		power: 				1,
		armor: 				0,
		health: 			8,
		abilities: 			{strike: 1, guard: 1, desperate_power: 1},
		hero_version: 			{
			theme: 				['heal_hero_ability','receive_damage_proc_ability'],
			not_theme: 			['type_structure','empower_hero_ability','damaging_hero','ally_hero_damaged_proc_ability','weaken_ability','poison_ability','stun_ability'],
			power: 				1,
			armor: 				0,
			health: 			40,
			abilities: 			{strike_unit: 1, allies_guard: 1, enrage_hv: 10},
		},
		quote: '\"You will not strike at our hero!\"',
	},
	sheep:{
		name: 				'sheep',
		type: 				'creature',
		subtypes: 			['animal','hoofed'],
		color: 				['colorless'],
		theme: 				[],
		needs_theme: 		['buff_hero_ability'],
		craft_theme: 		[],
		pick_chance: 		1,
		time: 				1,
		image: 				'cards/sheep.jpg',
		power: 				1,
		armor: 				0,
		health: 			5,
		abilities: 			{strike: 1, restore: 1},
		hero_version: 			{
			theme: 				['buff_hero_ability','guard_ability','heal_ally_ability'],
			not_theme: 			['subtype_undead','poison_ability','burn_ability','subtype_automaton','subtype_food'],
			power: 				1,
			armor: 				0,
			health: 			40,
			abilities: 			{strike_unit: 1, restore: 2},
		},
		quote: '\"Wool, milk and meat. Everything you need!\"',
	},
	shield_bash:{
		name: 				'shield bash',
		type: 				'spell',
		subtypes: 			['tactic'],
		color: 				['colorless'],
		theme: 				['aoe','fortify_ally_ability','fortify_self_ability','fortify_ability','fortifying_hero'],
		needs_theme: 		['fortify_ally_ability','fortify_self_ability','fortify_ability','fortifying_hero'],
		not_theme: 			['type_structure'],
		craft_theme: 		[],
		pick_chance: 		1,
		time: 				1,
		image: 				'cards/shield_bash.jpg',
		image_position: 	'right',
		power: 				false,
		armor: 				0,
		health: 			false,
		abilities: 			{ally_shield_bashes: 1, echo: 1, righthand: 1},
		quote: '\"A shield has many uses.\" - Theodull, the ancient king',
	},
	shield_mage:{
		name: 				'shield mage',
		type: 				'creature',
		subtypes: 			['human','mage','warrior'],
		color: 				['colorless'],
		theme: 				[],
		craft_theme: 		[],
		pick_chance: 		1,
		time: 				1,
		image: 				'cards/shield_mage.jpg',
		image_position: 	'top',
		power: 				false,
		armor: 				0,
		health: 			5,
		abilities: 			{arcane_bolt: 2, fortify_self: 1},
		hero_version: 			{
			theme: 				['fortify_ability','damaging_hero','fortifying_hero'],
			not_theme: 			['empower_hero_ability','empower_ally_ability'],
			power: 				false,
			armor: 				0,
			health: 			40,
			abilities: 			{arcane_bolt: 2, fortify_self: 1},
		},
		quote: '\"A mage trained for close combat.\"',
	},
	shield_medic:{
		name: 				'shield medic',
		type: 				'creature',
		subtypes: 			['human','warrior'],
		color: 				['colorless'],
		theme: 				[],
		craft_theme: 		[],
		pick_chance: 		1,
		time: 				1,
		image: 				'cards/shield_medic.jpg',
		image_position: 	'top right',
		power: 				1,
		armor: 				0,
		health: 			4,
		abilities: 			{strike: 1, fortify_self: 1, first_aid: 1},
		hero_version: 			{
			theme: 				['subtype_warrior','ally_takes_damage_proc_ability','fortifying_hero'],
			not_theme: 			['type_structure','subtype_animal','subtype_rogue','burn_ability','poison_ability','weaken_ability','one_health_creature','subtype_rune','subtype_cleric'],
			power: 				1,
			armor: 				0,
			health: 			40,
			abilities: 			{strike_unit: 1, fortify_self: 1, first_aid: 1},
		},
		quote: '\"If you get hurt, I will come to you.\"',
	},
	shield_page:{
		name: 				'shield page',
		type: 				'creature',
		subtypes: 			['human','warrior'],
		color: 				['colorless'],
		theme: 				[],
		craft_theme: 		[],
		pick_chance: 		1,
		time: 				1,
		image: 				'cards/shield_page.jpg',
		image_position: 	'top',
		power: 				1,
		armor: 				0,
		health: 			3,
		abilities: 			{strike: 1, fortify_hero: 1},
		hero_version: 			{
			theme: 				['subtype_warrior','fortify_ability','fortifying_hero'],
			not_theme: 			['burn_ability','poison_ability','type_structure','retreat_ability','echo_ability','subtype_rogue','subtype_undead','subtype_cleric','fragile_ability','evade_ability'],
			power: 				2,
			armor: 				0,
			health: 			40,
			abilities: 			{strike_unit: 1, fortify: 1},
		},
		quote: '\"I can carry your shield for you, my lord.\"',
	},
	shield_wall:{
		name: 				'shield wall',
		type: 				'spell',
		subtypes: 			['tactic'],
		color: 				['colorless'],
		theme: 				['subtype_warrior'],
		not_theme: 			[],
		craft_theme: 		[],
		pick_chance: 		1,
		time: 				1,
		image: 				'cards/shield_wall.jpg',
		power: 				false,
		armor: 				0,
		health: 			false,
		abilities: 			{fortify_all: 2, minimum_allies: 3, righthand: 1},
		quote: '\"Form up!\"',
		max_in_deck: 1,
	},
	shieldman:{
		name: 				'shieldman',
		type: 				'creature',
		subtypes: 			['human','warrior'],
		color: 				['colorless'],
		theme: 				[],
		craft_theme: 		[],
		pick_chance: 		1,
		time: 				1,
		image: 				'cards/shieldman.jpg',
		image_position: 	'top',
		power: 				2,
		armor: 				0,
		health: 			5,
		abilities: 			{strike: 1, fortify_self: 1},
		hero_version: 			{
			theme: 				['subtype_warrior','fortify_ability','fortifying_hero'],
			not_theme: 			['burn_ability','poison_ability','type_structure','retreat_ability','subtype_ritual','subtype_rogue','subtype_undead','doom_ability','empower_hero_ability','curse_ability','buff_hero_ability'],
			power: 				3,
			armor: 				0,
			health: 			40,
			abilities: 			{strike_unit: 1, fortify_self: 1},
		},
		quote: '\"They can survive a lot.\"',
	},
	ships_doctor:{
		name: 				'ship\'s doctor',
		type: 				'creature',
		subtypes: 			['human','rogue','cleric'],
		color: 				['colorless'],
		theme: 				[],
		needs_theme: 		['subtype_cleric','subtype_rogue','artifact_death_proc_ability'],
		craft_theme: 		[],
		pick_chance: 		1,
		time: 				1,
		image: 				'cards/ships_doctor.jpg',
		image_position: 	'top',
		power: 				1,
		armor: 				0,
		health: 			5,
		abilities: 			{strike: 1, plunder: 5, first_aid: 1},
		hero_version: 			{
			theme: 				['subtype_rogue','plunder_ability','subtype_cleric'],
			not_theme: 			['subtype_mage','subtype_warrior','subtype_witch','poison_ability','burn_ability','ally_creature_death_proc_ability'],
			power: 				2,
			armor: 				0,
			health: 			40,
			abilities: 			{strike_unit: 1, plunder: 2, first_aid: 1},
		},
		quote: '\"I am here to tend to the wounds, but if there is booty... I do not mind it.\"',
	},
	skeletal_guard:{
		name: 				'skeletal guard',
		type: 				'creature',
		subtypes: 			['undead','warrior'],
		color: 				['colorless'],
		theme: 				['resurrect_ability'],
		craft_theme: 		[],
		pick_chance: 		1,
		time: 				1,
		image: 				'cards/skeletal_guard.jpg',
		image_position: 	'top',
		power: 				1,
		armor: 				0,
		health: 			1,
		abilities: 			{strike: 1, guard: 1, gain_resurrect_charge: 1, undead: 1},
		hero_version: 			{
			theme: 				['resurrect_ability','ally_creature_death_proc_ability','receive_damage_proc_ability'],
			not_theme: 			['type_structure','evade_ability','movement_ability','subtype_villager','fear_ability','doom_ability','subtype_insect','subtype_fungus','enrage_ability','ally_hero_damaged_proc_ability'],
			power: 				3,
			armor: 				0,
			health: 			40,
			abilities: 			{strike_unit: 1, allies_guard: 1, gain_resurrect_charge: 1, undead: 1},
		},
		quote: '\"They died guarding their kingdom once. Now they will do so again.\"',
	},
	skeletal_knight:{
		name: 				'skeletal knight',
		type: 				'creature',
		subtypes: 			['undead','warrior'],
		color: 				['colorless'],
		theme: 				['resurrect_ability'],
		craft_theme: 		[],
		pick_chance: 		1,
		time: 				1,
		image: 				'cards/skeletal_knight.jpg',
		image_position: 	'top',
		power: 				1,
		armor: 				0,
		health: 			1,
		abilities: 			{charge: 1, strike: 1, gain_resurrect_charge: 1, undead: 1},
		hero_version: 			{
			theme: 				['resurrect_ability','ally_creature_death_proc_ability','empower_ally_ability'],
			not_theme: 			['type_structure','evade_ability','movement_ability','burn_ability','subtype_animal','subtype_villager','no_power_creature','ally_takes_damage_proc_ability','receive_damage_proc_ability','type_structure','subtype_trinket','subtype_food'],
			power: 				2,
			armor: 				0,
			health: 			40,
			abilities: 			{strike_unit: 1, ally_charges: 1, gain_resurrect_charge: 1, undead: 1},
		},
		quote: '\"They died riding their steed into battle. Their bond was never broken. Now they ride again.\"',
	},
	skeletal_mage:{
		name: 				'skeletal mage',
		type: 				'creature',
		subtypes: 			['undead','mage'],
		color: 				['colorless'],
		theme: 				['resurrect_ability'],
		craft_theme: 		[],
		pick_chance: 		1,
		time: 				1,
		image: 				'cards/skeletal_mage.jpg',
		image_position: 	'top',
		power: 				false,
		armor: 				0,
		health: 			1,
		abilities: 			{arcane_bolt: 1, gain_resurrect_charge: 1, undead: 1},
		hero_version: 			{
			theme: 				['resurrect_ability','arcane_bolts_ability','subtype_arcane'],
			not_theme: 			['type_structure','evade_ability','movement_ability'],
			power: 				false,
			armor: 				0,
			health: 			40,
			abilities: 			{arcane_bolt: 2, gain_resurrect_charge: 1, undead: 1},
		},
		quote: '\"Once a great mage, it came back using dark magic.\"',
	},
	skeletal_soldier:{
		name: 				'skeletal soldier',
		type: 				'creature',
		subtypes: 			['undead','warrior'],
		color: 				['colorless'],
		theme: 				['resurrect_ability'],
		craft_theme: 		[],
		pick_chance: 		1,
		time: 				1,
		image: 				'cards/skeletal_soldier.jpg',
		image_position: 	'top',
		power: 				1,
		armor: 				0,
		health: 			1,
		abilities: 			{strike: 1, fortify_self: 1, gain_resurrect_charge: 1, undead: 1},
		hero_version: 			{
			theme: 				['resurrect_ability','ally_creature_death_proc_ability','fortify_ability','fortifying_hero'],
			not_theme: 			['type_structure','evade_ability','movement_ability','fear_ability','doom_ability','subtype_insect','subtype_fungus','enrage_ability','ally_hero_damaged_proc_ability','ally_takes_damage_proc_ability','receive_damage_proc_ability','type_structure','subtype_trinket','subtype_food'],
			power: 				2,
			armor: 				0,
			health: 			40,
			abilities: 			{strike_unit: 1, fortify_self: 1, gain_resurrect_charge: 1, undead: 1},
		},
		quote: '\"They died fighting for their kingdom once. Now they will do so again.\"',
	},
	skeleton:{
		name: 				'skeleton',
		type: 				'creature',
		subtypes: 			['undead'],
		color: 				['colorless'],
		theme: 				['resurrect_ability'],
		craft_theme: 		[],
		pick_chance: 		1,
		time: 				1,
		image: 				'cards/skeleton.jpg',
		image_position: 	'top',
		power: 				1,
		armor: 				0,
		health: 			1,
		abilities: 			{strike: 1, gain_resurrect_charge: 1, undead: 1},
		hero_version: 			{
			theme: 				['resurrect_ability','ally_creature_death_proc_ability'],
			not_theme: 			['type_structure','evade_ability','movement_ability'],
			power: 				3,
			armor: 				0,
			health: 			40,
			abilities: 			{strike_unit: 1, gain_resurrect_charge: 1, undead: 1},
		},
		quote: '\"They do not know why they have risen.\"',
	},
	skirmisher:{
		name: 				'skirmisher',
		type: 				'creature',
		subtypes: 			['animal','hoofed','human','warrior'],
		color: 				['colorless'],
		theme: 				[],
		craft_theme: 		[],
		pick_chance: 		1,
		time: 				1,
		image: 				'cards/skirmisher.jpg',
		image_position: 	'top',
		power: 				1,
		armor: 				0,
		health: 			4,
		abilities: 			{charge: 1, strike: 1, coward: 1},
		hero_version: 			{
			theme: 				['charge_ability','run_away_ability','kill_proc_ability'],
			not_theme: 			['arcane_bolts_ability','dealt_damage_to_hero_proc_ability','ally_hero_damaged_proc_ability','subtype_rogue','subtype_undead','subtype_fungus','subtype_food'],
			power: 				1,
			armor: 				0,
			health: 			40,
			abilities: 			{strike_unit: 1, ally_charges: 1, evade: 3},
		},
		quote: '\"Get in and get out.\"',
	},
	slavers_whip:{
		name: 				'slaver\'s whip',
		type: 				'artifact',
		subtypes: 			['gear'],
		color: 				['colorless'],
		theme: 				['enrage_ability','ally_takes_damage_proc_ability','receive_damage_proc_ability'],
		needs_theme: 		[],
		not_theme: 			['type_structure','resurrect_ability','subtype_automaton'],
		craft_theme: 		[],
		pick_chance: 		1,
		time: 				1,
		image: 				'cards/slavers_whip.jpg',
		power: 				false,
		armor: 				0,
		health: 			false,
		abilities: 			{backlash: 2},
		quote: '\"Get back to work!\"',
		max_in_deck: 		1,
	},
	sleeping_giant:{
		name: 				'sleeping giant',
		type: 				'creature',
		subtypes: 			['giant'],
		color: 				['colorless'],
		theme: 				['enemy_played'],
		craft_theme: 		[],
		pick_chance: 		1,
		time: 				1,
		image: 				'cards/sleeping_giant.jpg',
		image_position: 	'top',
		power: 				0,
		armor: 				0,
		health: 			12,
		abilities: 			{strike_arrivals: 10, strike_moving: 1, strike: 1, enrage: 10},
		hero_version: 			{
			theme: 				['buff_hero_ability','heal_hero_ability','subtype_giant'],
			power: 				0,
			armor: 				0,
			health: 			40,
			abilities: 			{strike_arrivals: 10, strike_moving: 1, strike_unit: 1, enrage_hv: 10},
		},
		quote: '\"Do not disturb the giant!\"',
	},
	small_fungus:{
		name: 				'small fungus',
		type: 				'creature',
		subtypes: 			['fungus'],
		color: 				['colorless'],
		theme: 				[],
		craft_theme: 		[],
		pick_chance: 		1,
		time: 				1,
		image: 				'cards/small_fungus.jpg',
		power: 				1,
		armor: 				0,
		health: 			3,
		abilities: 			{strike: 1, spawn_sporeling: 2},
		hero_version: 			{
			theme: 				['ally_unit_card_played_proc_ability','ally_creature_death_proc_ability','subtype_fungus','sacrifice_ally_ability'],
			not_theme: 			['subtype_undead','subtype_animal','curse_ability','poison_ability','empower_ally_ability','projectile_ability','fear_ability','cleanse_ally_ability','fortify_ability','subtype_insect'],
			power: 				2,
			armor: 				0,
			health: 			40,
			abilities: 			{strike_unit: 1, spawn_sporeling: 3},
		},
		quote: '\"It always starts out small...\"',
	},
	smiling_clerk:{
		name: 				'smiling clerk',
		type: 				'creature',
		subtypes: 			['human','clerk'],
		color: 				['colorless'],
		theme: 				['on_play_proc_ability','ally_unit_card_played_proc_ability'],
		needs_theme: 		['ally_unit_card_played_proc_ability','retreat_ability'],
		craft_theme: 		[],
		pick_chance: 		1,
		time: 				1,
		image: 				'cards/smiling_clerk.jpg',
		image_position: 	'top',
		power: 				1,
		armor: 				0,
		health: 			5,
		abilities: 			{strike: 1, restoring_arrivals: 1},
		hero_version: 			{
			theme: 				['reclaim_ability','on_play_proc_ability','ally_unit_card_played_proc_ability','subtype_clerk'],
			not_theme: 			['subtype_rogue','subtype_animal','subtype_undead','subtype_giant','run_away_ability','type_add_card_to_deck_ability','empower_ally_ability','subtype_fungus','curse_ability','burn_ability','weaken_ability','poison_ability'],
			power: 				2,
			armor: 				0,
			health: 			40,
			abilities: 			{strike_unit: 1, restoring_arrivals: 1},
		},
		quote: '\"Welcome! I will enter your arrival in the registry.\"',
	},
	snail:{
		name: 				'snail',
		type: 				'creature',
		subtypes: 			['animal'],
		color: 				['colorless','gastropod'],
		theme: 				[],
		not_theme: 			[],
		craft_theme: 		[],
		pick_chance: 		1,
		time: 				1,
		image: 				'cards/snail.jpg',
		image_position: 	'right',
		power: 				1,
		armor: 				0,
		health: 			1,
		abilities: 			{strike: 1, trap: 10},
		hero_version: 			{
			theme: 				['stun_ability','run_away_ability','heal_hero_ability'],
			not_theme: 			['subtype_warrior','evade_ability','poison_ability'],
			power: 				1,
			armor: 				0,
			health: 			40,
			abilities: 			{strike_unit: 1, trap: 4},
		},
		quote: '\"Do not step on that. It will stick to your shoe forever.\"',
	},
	soldier:{
		name: 				'soldier',
		type: 				'creature',
		subtypes: 			['human','warrior'],
		color: 				['colorless'],
		theme: 				[],
		craft_theme: 		[],
		pick_chance: 		1,
		time: 				1,
		image: 				'cards/soldier.jpg',
		image_position: 	'top',
		power: 				2,
		armor: 				0,
		health: 			5,
		abilities: 			{strike: 1, plated: 1},
		hero_version: 			{
			theme: 				['subtype_warrior'],
			not_theme: 			['fragile_ability','any_spell_card_played_proc_ability','poison_ability','burn_ability','curse_ability','weaken_ability','fortify_ability','subtype_undead','subtype_fungus','subtype_cleric','subtype_rogue','subtype_archer'],
			power: 				2,
			armor: 				0,
			health: 			40,
			abilities: 			{strike_unit: 1, plated: 1},
		},
		quote: '\"Suited up for battle.\"',
	},
	soul_harvest:{
		name: 				'soul harvest',
		type: 				'spell',
		subtypes: 			['ritual'],
		color: 				['colorless'],
		theme: 				['aoe'],
		craft_theme: 		[],
		pick_chance: 		1,
		time: 				1,
		image: 				'cards/soul_harvest.jpg',
		image_position: 	'top',
		power: 				false,
		armor: 				0,
		health: 			false,
		abilities: 			{reap_all: 1, trophy_kill: 3, echo: 1},
		quote: '\"It is time to harvest!\"',
		max_in_deck: 		1,
	},
	spell_blade:{
		name: 				'spell blade',
		type: 				'artifact',
		subtypes: 			['rune','gear'],
		color: 				['colorless'],
		theme: 				['artifact_death_proc_ability','subtype_warrior','fragile_ability'],
		not_theme: 			[],
		craft_theme: 		[],
		pick_chance: 		1,
		time: 				1,
		image: 				'cards/spell_rune.jpg',
		power: 				false,
		armor: 				0,
		health: 			false,
		abilities: 			{empower_arrival: 2, counter_spell: 1},
		quote: '\"A weapon forged to fight mages.\"',
		max_in_deck: 		1,
	},
	spider:{
		name: 				'spider',
		type: 				'creature',
		subtypes: 			['animal','arachnid'],
		color: 				['colorless'],
		theme: 				[],
		craft_theme: 		[],
		pick_chance: 		1,
		time: 				1,
		image: 				'cards/spider.jpg',
		power: 				1,
		armor: 				0,
		health: 			4,
		abilities: 			{strike: 1, trap: 5, feast: 1},
		hero_version: 			{
			theme: 				['stun_ability','heal_hero_ability'],
			not_theme: 			[],
			power: 				1,
			armor: 				0,
			health: 			40,
			abilities: 			{strike_unit: 1, trap: 5, feast: 1},
		},
		quote: '\"Itsy bitsy spider...\"',
	},
	spike_bot:{
		name: 				'spike bot',
		type: 				'structure',
		subtypes: 			['automaton'],
		color: 				['colorless'],
		theme: 				[],
		not_theme: 			['type_creature'],
		needs_theme: 		[],
		craft_theme: 		[],
		pick_chance: 		1,
		time: 				1,
		image: 				'cards/spike_bot.jpg',
		image_position: 	'top',
		power: 				1,
		armor: 				0,
		health: 			6,
		abilities: 			{strike: 1, thorns: 1},
		hero_version: 			{
			theme: 				['subtype_automaton','thorns_ability','repairing_ability','summon_structure_ability','damaging_hero'],
			not_theme: 			['subtype_plant','curse_ability','doom_ability','subtype_animal','subtype_undead','subtype_fungus','sacrifice_ally_ability','active_healing_ability','empower_hero_ability'],
			power: 				2,
			armor: 				0,
			health: 			40,
			abilities: 			{strike_unit: 1, thorns: 1},
		},
		quote: '\"Lucia was never one to make something aggressive. But these will make sure they do not dare attack.\"',
	},
	sporeling:{
		name: 				'sporeling',
		type: 				'creature',
		subtypes: 			['fungus'],
		color: 				['colorless'],
		theme: 				[],
		craft_theme: 		[],
		pick_chance: 		0,
		time: 				1,
		image: 				'cards/sporeling.jpg',
		power: 				1,
		armor: 				0,
		health: 			1,
		abilities: 			{strike: 1},
		quote: '\"Phew! What is that smell?!\"',
	},
	squire:{
		name: 				'squire',
		type: 				'creature',
		subtypes: 			['human','warrior'],
		color: 				['colorless'],
		theme: 				[],
		needs_theme: 		['empower_hero_ability'],
		craft_theme: 		[],
		pick_chance: 		1,
		time: 				1,
		image: 				'cards/squire.jpg',
		image_position: 	'top',
		power: 				1,
		armor: 				0,
		health: 			3,
		abilities: 			{strike: 1, empower_hero: 1},
		hero_version: 			{
			theme: 				['subtype_warrior','heal_hero_ability','kill_proc_ability','nurture_ability'],
			not_theme: 			['empower_ally_ability','own_death_proc_ability','stun_ability','burn_ability','arcane_bolts_ability','subtype_rogue','subtype_cleric','subtype_undead','no_power_creature','subtype_potion','artifact_death_proc_ability','any_spell_card_played_proc_ability','retreat_ability'],
			power: 				2,
			armor: 				0,
			health: 			40,
			abilities: 			{strike_unit: 1, empower_ally: 7},
		},
		quote: '\"Let me carry your weapon for you, my lord.\"',
	},
	stale_rations:{
		name: 				'stale rations',
		type: 				'spell',
		subtypes: 			['food'],
		color: 				['colorless'],
		theme: 				[],
		not_theme: 			['type_structure','subtype_undead'],
		craft_theme: 		[],
		pick_chance: 		1,
		time: 				1,
		image: 				'cards/stale_rations.jpg',
		power: 				false,
		armor: 				0,
		health: 			false,
		abilities: 			{heal: 1, echo: 1},
		quote: '\"Choke it down, you dainty wallflowers! Your brothers and fathers marched on half this slop in the Great War - and died with honor!\" - Lena, crual taskmaster<br/><br/>Credit: Pyrothecat',
	},
	stampede:{
		name: 				'stampede',
		type: 				'spell',
		subtypes: 			['tactic'],
		color: 				['colorless'],
		theme: 				['subtype_hoofed','aoe'],
		craft_theme: 		[],
		pick_chance: 		1,
		time: 				1,
		image: 				'cards/stampede.jpg',
		power: 				false,
		armor: 				0,
		health: 			false,
		abilities: 			{ally_charges: 4, righthand: 1},
		quote: '\"Charge!\"',
		max_in_deck: 		1,
	},
	steak:{
		name: 				'steak',
		type: 				'artifact',
		subtypes: 			['food'],
		color: 				['colorless'],
		theme: 				[],
		not_theme: 			[],
		craft_theme: 		[],
		pick_chance: 		1,
		time: 				1,
		image: 				'cards/steak.jpg',
		power: 				false,
		armor: 				0,
		health: 			false,
		abilities: 			{empower_creature: 10, bolster_creature: 1, limited_uses: 3},
		quote: '\"You cannot stop at one bite.\"',
	},
	steel_glasses:{
		name: 				'steel glasses',
		type: 				'artifact',
		subtypes: 			['trinket'],
		color: 				['colorless'],
		theme: 				['draw_cards_ability','type_add_card_to_deck_ability'],
		needs_theme: 		['draw_cards_ability','type_add_card_to_deck_ability'],
		not_theme: 			[],
		craft_theme: 		[],
		pick_chance: 		1,
		time: 				1,
		image: 				'cards/steel_glasses.jpg',
		power: 				false,
		armor: 				0,
		health: 			false,
		abilities: 			{discard_unplayed: 1, empowering_discards: 1, shielding_discards: 1},
		quote: '\"We can protect ourselves from events that have happened before.\"',
		max_in_deck: 		1,
	},
	stone_fort:{
		name: 				'stone fort',
		type: 				'structure',
		subtypes: 			['wall','fortress'],
		color: 				['colorless'],
		theme: 				[],
		craft_theme: 		[],
		pick_chance: 		1,
		time: 				1,
		image: 				'cards/stone_fort.jpg',
		power: 				false,
		armor: 				0,
		health: 			6,
		abilities: 			{fortify_self: 1, form_tower: 1},
		hero_version: 			{
			theme: 				['subtype_archer','subtype_witch','fortifying_hero'],
			not_theme: 			['empower_hero_ability','damaging_hero','poison_ability','type_add_card_to_deck_ability'],
			power: 				false,
			armor: 				0,
			health: 			40,
			abilities: 			{fortify: 3},
		},
		quote: '\"We can stay safe here.\"',
	},
	stone_wall:{
		name: 				'stone wall',
		type: 				'structure',
		subtypes: 			['wall','fortress'],
		color: 				['colorless'],
		theme: 				['subtype_mage','subtype_archer','subtype_witch'],
		not_theme: 			['type_structure'],
		craft_theme: 		[],
		pick_chance: 		1,
		time: 				1,
		image: 				'cards/stone_wall.jpg',
		image_position: 	'top',
		power: 				false,
		armor: 				0,
		health: 			6,
		abilities: 			{join_walls: 1},
		hero_version: 			{
			theme: 				['type_structure','repairing_ability'],
			not_theme: 			['empower_hero_ability','damaging_hero','empower_ally_ability','subtype_plant','fortify_ability'],
			power: 				false,
			armor: 				0,
			health: 			40,
			abilities: 			{fortify: 3},
		},
		quote: '\"Sometimes, the best offence is a good defence.\"',
	},
	suckerfish:{
		name: 				'suckerfish',
		type: 				'creature',
		subtypes: 			['animal','aquatic'],
		color: 				['colorless'],
		theme: 				[],
		craft_theme: 		[],
		pick_chance: 		1,
		time: 				1,
		image: 				'cards/suckerfish.jpg',
		image_position: 	'top left',
		power: 				1,
		armor: 				0,
		health: 			3,
		abilities: 			{strike: 1, leech: 1},
		hero_version: 			{
			theme: 				['grant_regeneration_ability','bolster_ally_ability','enrage_ability'],
			not_theme: 			['subtype_food'],
			power: 				2,
			armor: 				0,
			health: 			40,
			abilities: 			{strike_unit: 1, leech: 1},
		},
		quote: '\"When they are around, blood is thinner than water.\"<br/><br/>Credit: Jal',
	},
	surprise_attack:{
		name: 				'surprise attack',
		type: 				'spell',
		subtypes: 			['tactic'],
		color: 				['colorless'],
		theme: 				['subtype_warrior'],
		craft_theme: 		[],
		pick_chance: 		1,
		time: 				1,
		image: 				'cards/surprise_attack.jpg',
		image_position: 	'top right',
		power: 				false,
		armor: 				0,
		health: 			false,
		abilities: 			{surprise_attack: 2, echo: 1, righthand: 1},
		quote: '\"It\'s a matter of getting the jump on your enemy.\"',
		max_in_deck: 		1,
	},
	swamp_gas:{
		name: 				'swamp gas',
		type: 				'spell',
		subtypes: 			['tactic'],
		color: 				['colorless'],
		theme: 				['subtype_plant','grant_regeneration_ability','aoe'],
		not_theme: 			['on_play_proc_ability'],
		craft_theme: 		[],
		pick_chance: 		1,
		time: 				1,
		image: 				'cards/swamp_gas.jpg',
		power: 				false,
		armor: 				0,
		health: 			false,
		abilities: 			{weaken_all: 1, echo: 1},
		quote: '\"Those gasses have a debilitating effect.\"',
		max_in_deck: 		1,
	},
	swamp_of_sadness:{
		name: 				'swamp of sadness',
		type: 				'structure',
		subtypes: 			['area'],
		color: 				['colorless'],
		theme: 				[],
		craft_theme: 		[],
		pick_chance: 		1,
		time: 				1,
		image: 				'cards/swamp_of_sadness.jpg',
		power: 				false,
		armor: 				0,
		health: 			5,
		abilities: 			{weaken_all: 1, doom_all: 1},
		hero_version: 			{
			theme: 				['doom_ability','weaken_ability','bolster_hero_ability'],
			not_theme: 			['poison_ability','subtype_insect','movement_ability','damaging_hero','empower_hero_ability'],
			power: 				false,
			armor: 				0,
			health: 			40,
			abilities: 			{weaken_all: 1, doom_all: 1},
		},
		quote: '\"Many horses have drowned in that swamp.\"',
	},
	sweet_dreams:{
		name: 				'sweet dreams',
		type: 				'spell',
		subtypes: 			['ritual'],
		color: 				['colorless'],
		theme: 				[],
		not_theme: 			['subtype_rogue','buff_hero_ability','stun_ability'],
		needs_theme: 		['heal_hero_ability','reclaim_ability','draw_cards_ability'],
		craft_theme: 		[],
		pick_chance: 		1,
		time: 				1,
		image: 				'cards/sweet_dreams.jpg',
		power: 				false,
		armor: 				0,
		health: 			false,
		abilities: 			{stun_ally: 10, restore_on_act: 6, reclaim_on_act: 1, draw_on_act: 1},
		quote: '\"I had the best of dreams! - Did any of it come true?\"',
		max_in_deck: 		1,
	},
	sword:{
		name: 				'sword',
		type: 				'artifact',
		subtypes: 			['gear'],
		color: 				['colorless'],
		theme: 				['subtype_warrior'],
		craft_theme: 		[],
		pick_chance: 		1,
		time: 				1,
		image: 				'cards/sword.jpg',
		power: 				false,
		armor: 				0,
		health: 			false,
		abilities: 			{empower_hero: 1},
		quote: '\"A weapon suited for a hero.\"',
		max_in_deck: 		4,
	},
	swordsman:{
		name: 				'swordsman',
		type: 				'creature',
		subtypes: 			['human','warrior'],
		color: 				['colorless'],
		theme: 				[],
		craft_theme: 		[],
		pick_chance: 		1,
		time: 				1,
		image: 				'cards/swordsman.jpg',
		image_position: 	'top',
		power: 				3,
		armor: 				0,
		health: 			5,
		abilities: 			{strike: 1, adrenaline: 8},
		hero_version: 			{
			theme: 				['subtype_warrior'],
			not_theme: 			['burn_ability','poison_ability','doom_ability','subtype_rogue','subtype_undead','subtype_tactic'],
			power: 				3,
			armor: 				0,
			health: 			40,
			abilities: 			{strike_unit: 1, adrenaline_hv: 1},
		},
		quote: '\"Ready for a fight.\"',
	},
	tactical_retreat:{
		name: 				'tactical retreat',
		type: 				'spell',
		subtypes: 			['tactic'],
		color: 				['colorless'],
		theme: 				[],
		not_theme: 			[],
		craft_theme: 		[],
		pick_chance: 		1,
		time: 				1,
		image: 				'cards/tactical_retreat.jpg',
		power: 				false,
		armor: 				0,
		health: 			false,
		abilities: 			{unsummon_ally: 1, echo: 1},
		quote: '\"I\'m not scared! I\'m just tactically retreating.\"',
		max_in_deck: 		1,
	},
	tactician:{
		name: 				'tactician',
		type: 				'creature',
		subtypes: 			['human','warrior'],
		color: 				['colorless'],
		theme: 				[],
		craft_theme: 		[],
		pick_chance: 		1,
		time: 				1,
		image: 				'cards/tactician.jpg',
		image_position: 	'top left',
		power: 				1,
		armor: 				0,
		health: 			5,
		abilities: 			{strike: 1, devise_tactic: 4},
		hero_version: 			{
			theme: 				['subtype_warrior'],
			not_theme: 			['type_spell','projectile_ability','subtype_undead','subtype_rogue','doom_ability','burn_ability'],
			power: 				1,
			armor: 				0,
			health: 			40,
			abilities: 			{strike_unit: 1, devise_tactic: 4},
		},
		quote: '\"A good plan can win the day.\"',
	},
	taipan:{
		name: 				'taipan',
		type: 				'creature',
		subtypes: 			['animal','serpent'],
		color: 				['colorless'],
		theme: 				[],
		craft_theme: 		[],
		pick_chance: 		1,
		time: 				1,
		image: 				'cards/taipan.jpg',
		power: 				2,
		armor: 				0,
		health: 			5,
		abilities: 			{strike: 1, venom: 1, counter: 1},
		hero_version: 			{
			theme: 				['poison_ability','subtype_serpent'],
			power: 				1,
			armor: 				0,
			health: 			40,
			abilities: 			{strike_unit: 1, venom: 1, counter: 1},
		},
		quote: '\"Large, but have a fast venomous bite. Do not go near them.\"',
	},
	tavern:{
		name: 				'tavern',
		type: 				'structure',
		subtypes: 			['wall','villager'],
		color: 				['colorless'],
		theme: 				['type_creature'],
		not_theme: 			['type_structure'],
		craft_theme: 		[],
		pick_chance: 		1,
		time: 				1,
		image: 				'cards/tavern.jpg',
		image_position: 	'bottom',
		power: 				false,
		armor: 				0,
		health: 			5,
		abilities: 			{encourage_creature: 2},
		hero_version: 			{
			theme: 				['subtype_villager'],
			not_theme: 			['empower_hero_ability','type_structure','damaging_hero','no_power_creature'],
			power: 				false,
			armor: 				0,
			health: 			40,
			abilities: 			{encourage_creature: 3},
		},
		quote: '\"Come and have a drink!\"',
	},
	taxes:{
		name: 				'taxes',
		type: 				'spell',
		subtypes: 			['ritual'],
		color: 				['colorless'],
		theme: 				['artifact_death_proc_ability'],
		needs_theme: 		['artifact_death_proc_ability','subtype_ritual','kill_proc_ability'],
		craft_theme: 		[],
		pick_chance: 		1,
		time: 				1,
		image: 				'cards/taxes.jpg',
		image_position: 	'top right',
		power: 				false,
		armor: 				0,
		health: 			false,
		abilities: 			{break: 3, trophy_kill: 5},
		quote: '\"Bathe in the wealth.\"',
		max_in_deck: 		1,
	},
	thief:{
		name: 				'thief',
		type: 				'creature',
		subtypes: 			['human','rogue'],
		color: 				['colorless'],
		theme: 				[],
		craft_theme: 		[],
		pick_chance: 		1,
		time: 				1,
		image: 				'cards/thief.jpg',
		image_position: 	'top',
		power: 				1,
		armor: 				0,
		health: 			1,
		abilities: 			{run_away: 1, strike: 1, steal: 1, coward: 1},
		hero_version: 			{
			theme: 				['subtype_rogue','buff_hero_ability','fear_ability'],
			not_theme: 			['subtype_plant','subtype_animal','break_ability','fortify_ability','ally_hero_damaged_proc_ability','subtype_warrior'],
			power: 				1,
			armor: 				0,
			health: 			40,
			abilities: 			{strike_unit: 1, steal: 1, evade: 3},
		},
		quote: '\"Where did my purse go?!\"',
		max_in_deck: 		1,
	},
	thug:{
		name: 				'thug',
		type: 				'creature',
		subtypes: 			['human','rogue'],
		color: 				['colorless'],
		theme: 				[],
		craft_theme: 		[],
		pick_chance: 		1,
		time: 				1,
		image: 				'cards/thug.jpg',
		image_position: 	'top',
		power: 				2,
		armor: 				0,
		health: 			4,
		abilities: 			{strike: 1, plunder: 5},
		hero_version: 			{
			theme: 				['subtype_rogue','fear_ability'],
			not_theme: 			['subtype_plant','subtype_animal','break_ability'],
			power: 				3,
			armor: 				0,
			health: 			40,
			abilities: 			{strike_unit: 1, plunder: 5},
		},
		quote: '\"They find a knife and suddenly think they can bully you.\"',
	},
	tiltyard:{
		name: 				'tiltyard',
		type: 				'structure',
		subtypes: 			['area'],
		color: 				['colorless'],
		theme: 				['kill_proc_ability'],
		needs_theme: 		['charge_ability','run_away_ability','movement_ability','kill_proc_ability','retreat_ability'],
		not_theme: 			[],
		craft_theme: 		[],
		pick_chance: 		1,
		time: 				1,
		image: 				'cards/tiltyard.jpg',
		image_position: 	'top',
		power: 				false,
		armor: 				0,
		health: 			6,
		abilities: 			{ally_charges: 1, adrenal_kills: 1, restoring_kills: 1},
		hero_version: 			{
			theme: 				['subtype_hoofed','run_away_ability','flying_ability'],
			not_theme: 			['empower_hero_ability','damaging_hero','no_power_creature','guard_ability','grant_flying_ability','retreat_ability'],
			power: 				false,
			armor: 				0,
			health: 			40,
			abilities: 			{ally_charges: 1, adrenal_kills: 1, restoring_kills: 1},
		},
		quote: '\"Clear out the area. Let\'s see what they can do with some room.\"',
		max_in_deck: 		1,
	},
	toad:{
		name: 				'toad',
		type: 				'creature',
		subtypes: 			['animal','amphibian'],
		color: 				['colorless'],
		theme: 				[],
		craft_theme: 		[],
		pick_chance: 		1,
		time: 				1,
		image: 				'cards/toad.jpg',
		image_position: 	'top',
		power: 				1,
		armor: 				0,
		health: 			3,
		abilities: 			{strike: 1, guard: 1, poison_aura: 1},
		hero_version: 			{
			theme: 				['poison_ability','subtype_amphibian','heal_hero_ability'],
			not_theme: 			['burn_ability','kill_proc_ability','weaken_ability','stun_ability'],
			power: 				1,
			armor: 				0,
			health: 			40,
			abilities: 			{strike_unit: 1,  ally_runs_away: 2, poison_aura: 1},
		},
		quote: '\"Harmless unless you touch it.\"',
	},
	torch:{
		name: 				'torch',
		type: 				'artifact',
		subtypes: 			['gear'],
		color: 				['colorless'],
		theme: 				['damaging_hero'],
		not_theme: 			[],
		craft_theme: 		[],
		pick_chance: 		1,
		time: 				1,
		image: 				'cards/torch.jpg',
		power: 				false,
		armor: 				0,
		health: 			false,
		abilities: 			{igniting_hero: 5, cleanse_poison: 1},
		quote: '\"Swing it at your enemy or use it to cauterize a wound.\"',
		max_in_deck: 		1,
	},
	torchbearer:{
		name: 				'torchbearer',
		type: 				'creature',
		subtypes: 			['human','villager'],
		color: 				['colorless'],
		theme: 				[],
		craft_theme: 		[],
		pick_chance: 		1,
		time: 				1,
		image: 				'cards/torchbearer.jpg',
		image_position: 	'top',
		power: 				1,
		armor: 				0,
		health: 			5,
		abilities: 			{strike: 1, ignites: 1, cleanse_poison: 1},
		hero_version: 			{
			theme: 				['dealt_damage_proc_ability'],
			not_theme: 			['subtype_cleric','subtype_mage','subtype_witch','subtype_warrior','subtype_animal','curse_ability','doom_ability'],
			power: 				2,
			armor: 				0,
			health: 			40,
			abilities: 			{strike_unit: 1, ignites: 1, cleanse_poison: 1},
		},
		quote: '\"She carries a torch to light the way.\"',
	},
	toxic_robes:{
		name: 				'toxic robes',
		type: 				'artifact',
		subtypes: 			['gear'],
		color: 				['colorless'],
		theme: 				[],
		needs_theme: 		['poison_ability','ally_hero_damaged_proc_ability'],
		not_theme: 			[],
		craft_theme: 		[],
		pick_chance: 		1,
		time: 				1,
		image: 				'cards/toxic_robes.jpg',
		image_position: 	'top',
		power: 				false,
		armor: 				0,
		health: 			false,
		abilities: 			{poisonous_hero: 1},
		quote: '\"It will not protect you, but it will not protect them.\"',
	},
	toy_dragon:{
		name: 				'toy dragon',
		type: 				'artifact',
		subtypes: 			['trinket'],
		color: 				['colorless'],
		theme: 				['artifact_death_proc_ability'],
		needs_theme: 		['fragile_ability','artifact_death_proc_ability','ally_hero_damaged_proc_ability'],
		pick_chance: 		1,
		time: 				1,
		image: 				'cards/toy_dragon.jpg',
		power: 				false,
		armor: 				0,
		health: 			false,
		abilities: 			{final_restore: 5, fragile: 100},
		quote: '\"The toy brings joy, but the child still dreams of the father who made it, and wishes he had returned home alive.\"<br/><br/>Credit: Pyrothecat',
	},
	trophy_case:{
		name: 				'trophy case',
		type: 				'artifact',
		subtypes: 			['trinket'],
		color: 				['colorless'],
		theme: 				['heal_hero_ability','kill_proc_ability'],
		needs_theme: 		['heal_hero_ability','kill_proc_ability'],
		craft_theme: 		[],
		pick_chance: 		1,
		time: 				1,
		image: 				'cards/trophy_case.jpg',
		power: 				false,
		armor: 				0,
		health: 			false,
		abilities: 			{restoring_kills: 1},
		quote: '\"This is where I would put all my trophies. If I had any...\"',
		max_in_deck: 		1,
	},
	venom_archer:{
		name: 				'venom archer',
		type: 				'creature',
		subtypes: 			['human','archer'],
		color: 				['colorless'],
		theme: 				[],
		craft_theme: 		[],
		pick_chance: 		1,
		time: 				1,
		image: 				'cards/venom_archer.jpg',
		image_position: 	'top',
		power: 				1,
		armor: 				0,
		health: 			5,
		abilities: 			{shoot: 1, venom: 2},
		hero_version: 			{
			theme: 				['subtype_archer','poison_ability'],
			not_theme: 			['subtype_animal','curse_ability','doom_ability','burn_ability','fragile_ability'],
			power: 				2,
			armor: 				0,
			health: 			40,
			abilities: 			{shoot_unit: 1, venom: 1},
		},
		quote: '\"Poison them from afar!\"',
	},
	venom_bug:{
		name: 				'venom bug',
		type: 				'creature',
		subtypes: 			['animal','insect'],
		color: 				['colorless'],
		theme: 				[],
		needs_theme: 		[],
		craft_theme: 		[],
		pick_chance: 		1,
		time: 				1,
		image: 				'cards/venom_bug.jpg',
		power: 				1,
		armor: 				0,
		health: 			1,
		abilities: 			{empowering_poison: 1, strike: 1, venom: 1},
		hero_version: 			{
			theme: 				['subtype_insect','poison_ability'],
			not_theme: 			['subtype_rogue','subtype_villager','subtype_witch','subtype_warrior','grant_stealth_ability','retreat_ability','buff_hero_ability','ally_hero_damaged_proc_ability','enemy_damaged_by_hero_proc_ability'],
			power: 				2,
			armor: 				0,
			health: 			40,
			abilities: 			{empowering_poison: 1, strike_unit: 1, venom: 1},
		},
		quote: '\"It might be small, but it\'s bite is deadly.\"',
		verified: true,
	},
	venom_droid:{
		name: 				'venom droid',
		type: 				'structure',
		subtypes: 			['automaton'],
		color: 				['colorless'],
		theme: 				[],
		not_theme: 			['type_creature'],
		needs_theme: 		[],
		craft_theme: 		[],
		pick_chance: 		1,
		time: 				1,
		image: 				'cards/venom_droid.jpg',
		image_position: 	'top',
		power: 				1,
		armor: 				0,
		health: 			4,
		abilities: 			{strike: 1, venom: 1},
		hero_version: 			{
			theme: 				['subtype_automaton','poison_ability','repairing_ability'],
			not_theme: 			['subtype_plant','curse_ability','doom_ability','burn_ability','subtype_animal','subtype_undead','subtype_fungus','sacrifice_ally_ability','damaging_hero'],
			power: 				1,
			armor: 				0,
			health: 			40,
			abilities: 			{strike_unit: 1, venom: 2},
		},
		quote: '\"Built by Lucia to be a medical droid, but something went very wrong.\"',
	},
	venom_mage:{
		name: 				'venom mage',
		type: 				'creature',
		subtypes: 			['human','mage'],
		color: 				['colorless'],
		theme: 				[],
		craft_theme: 		[],
		pick_chance: 		1,
		time: 				1,
		image: 				'cards/venom_mage.jpg',
		image_position: 	'top',
		power: 				false,
		armor: 				0,
		health: 			5,
		abilities: 			{arcane_bolt: 2, venom: 2},
		hero_version: 			{
			theme: 				['poison_ability','subtype_mage'],
			not_theme: 			['empower_hero_ability','empower_ally_ability','subtype_witch','subtype_warrior','subtype_animal','subtype_rogue','burn_ability','fortify_ability'],
			power: 				false,
			armor: 				0,
			health: 			40,
			abilities: 			{arcane_bolt: 1, venom: 2},
		},
		quote: '\"Her magic is infused with poison.\"',
	},
	venom_witch:{
		name: 				'venom witch',
		type: 				'creature',
		subtypes: 			['human','witch'],
		color: 				['colorless'],
		theme: 				[],
		not_theme: 			['type_structure'],
		craft_theme: 		[],
		pick_chance: 		1,
		time: 				1,
		image: 				'cards/venom_witch.jpg',
		image_position: 	'top',
		power: 				1,
		armor: 				0,
		health: 			5,
		abilities: 			{strike: 1, venom: 2, cursed_touch: 1},
		hero_version: 			{
			theme: 				['poison_ability','subtype_witch'],
			not_theme: 			['empower_hero_ability','empower_ally_ability','subtype_mage','subtype_warrior','subtype_animal','subtype_rogue','burn_ability','type_structure'],
			power: 				2,
			armor: 				0,
			health: 			40,
			abilities: 			{strike_unit: 1, venom: 1, cursed_touch: 1},
		},
		quote: '\"She has a dark touch.\"',
	},
	venomous_dagger:{
		name: 				'venomous dagger',
		type: 				'artifact',
		subtypes: 			['gear'],
		color: 				['colorless'],
		theme: 				['damaging_hero'],
		needs_theme: 		['poison_ability','damaging_hero'],
		not_theme: 			[],
		craft_theme: 		[],
		pick_chance: 		1,
		time: 				1,
		image: 				'cards/poison_dagger.jpg',
		power: 				false,
		armor: 				0,
		health: 			false,
		abilities: 			{venomous_hero: 7},
		quote: '\"Just a tiny stab will send them into a fever.\"',
		max_in_deck: 		2,
	},
	viking:{
		name: 				'viking',
		type: 				'creature',
		subtypes: 			['human','warrior','rogue'],
		color: 				['colorless'],
		theme: 				[],
		craft_theme: 		[],
		pick_chance: 		1,
		time: 				1,
		image: 				'cards/viking.jpg',
		image_position: 	'top',
		power: 				3,
		armor: 				0,
		health: 			5,
		abilities: 			{strike: 1, plunder: 5, fortify_self: 1},
		hero_version: 			{
			theme: 				['dealt_damage_proc_ability','fortifying_hero'],
			not_theme: 			['empower_hero_ability','empower_ally_ability','subtype_mage','subtype_witch','subtype_animal','subtype_villager','projectile_ability'],
			power: 				3,
			armor: 				0,
			health: 			40,
			abilities: 			{strike_unit: 1, plunder: 1, fortify_self: 1},
		},
		quote: '\"Ready to raid and plunder.\"',
	},
	village_defender:{
		name: 				'village defender',
		type: 				'creature',
		subtypes: 			['human','villager','warrior'],
		color: 				['colorless'],
		theme: 				['type_structure'],
		needs_theme: 		['type_structure'],
		craft_theme: 		[],
		pick_chance: 		1,
		time: 				1,
		image: 				'cards/village_defender.jpg',
		image_position: 	'top',
		power: 				2,
		armor: 				0,
		health: 			6,
		abilities: 			{empowering_structures: 1, strike: 1},
		hero_version: 			{
			theme: 				['type_structure','subtype_villager'],
			not_theme: 			['projectile_ability','poison_ability','burn_ability','doom_ability','curse_ability','empower_ally_ability','add_creature_card_to_deck_ability','empower_hero_ability','receive_damage_proc_ability'],
			power: 				2,
			armor: 				0,
			health: 			40,
			abilities: 			{empowering_structures: 1, strike_unit: 1},
		},
		quote: '\"They will defend their village.\"',
	},
	vine_caster:{
		name: 				'vine caster',
		type: 				'creature',
		subtypes: 			['human','mage'],
		color: 				['colorless'],
		theme: 				[],
		craft_theme: 		[],
		pick_chance: 		1,
		time: 				1,
		image: 				'cards/vine_caster.jpg',
		image_position: 	'top',
		power: 				false,
		armor: 				0,
		health: 			5,
		abilities: 			{arcane_bolt: 1, stunning_touch: 3},
		hero_version: 			{
			theme: 				['subtype_plant','damaging_hero','stun_ability'],
			not_theme: 			['empower_hero_ability','empower_ally_ability','poison_ability','curse_ability'],
			power: 				false,
			armor: 				0,
			health: 			40,
			abilities: 			{arcane_bolt: 2, stunning_touch: 1},
		},
		quote: '\"Oh, you did not just throw that geen stuff at me!\"',
	},
	volcanic_warrior:{
		name: 				'volcanic warrior',
		type: 				'creature',
		subtypes: 			['human','warrior'],
		color: 				['colorless'],
		theme: 				[],
		craft_theme: 		[],
		pick_chance: 		1,
		time: 				1,
		image: 				'cards/volcanic_warrior.jpg',
		image_position: 	'top',
		power: 				3,
		armor: 				0,
		health: 			6,
		abilities: 			{strike: 1, burning_aura: 1, resist_fire: 1},
		hero_version: 			{
			theme: 				['burn_ability','heal_hero_ability','ally_hero_damaged_proc_ability'],
			not_theme: 			['ally_hero_deals_damage_ability','empower_hero_ability','subtype_mage','subtype_witch','subtype_animal','subtype_villager','subtype_cleric','subtype_rogue','fear_ability','add_artifact_card_to_deck_ability','doom_ability','curse_ability','poison_ability','ally_kill_enemy_proc_ability','weaken_ability'],
			power: 				2,
			armor: 				0,
			health: 			40,
			abilities: 			{strike_unit: 1, burning_aura: 1, resist_fire: 1},
		},
		quote: '\"Heat radiates from his armour.\"',
	},
	volcano_dancer:{
		name: 				'volcano dancer',
		type: 				'creature',
		subtypes: 			['human','rogue'],
		color: 				['colorless'],
		theme: 				[],
		craft_theme: 		[],
		pick_chance: 		1,
		time: 				1,
		image: 				'cards/volcano_dancer.jpg',
		image_position: 	'top',
		power: 				1,
		armor: 				0,
		health: 			5,
		abilities: 			{strike: 1, evade: 5, resist_fire: 1},
		hero_version: 			{
			theme: 				['buff_hero_ability','retreat_ability','evading_hero'],
			not_theme: 			['one_health_creature','fortify_ability','slow_unit'],
			power: 				1,
			armor: 				0,
			health: 			40,
			abilities: 			{strike_unit: 1, evade: 5, resist_fire: 1},
		},
		quote: '\"I love to dance in the heat.\"',
	},
	walking_fungus:{
		name: 				'walking fungus',
		type: 				'creature',
		subtypes: 			['fungus'],
		color: 				['colorless'],
		theme: 				[],
		craft_theme: 		[],
		pick_chance: 		1,
		time: 				1,
		image: 				'cards/walking_fungus.jpg',
		power: 				1,
		armor: 				0,
		health: 			5,
		abilities: 			{strike: 1, spawn_sporeling: 3},
		hero_version: 			{
			theme: 				['ally_unit_card_played_proc_ability','ally_creature_death_proc_ability','subtype_fungus','sacrifice_ally_ability'],
			not_theme: 			['subtype_undead','subtype_animal','curse_ability','poison_ability','empower_ally_ability','projectile_ability','fear_ability','cleanse_ally_ability','fortify_ability','subtype_insect'],
			power: 				2,
			armor: 				0,
			health: 			40,
			abilities: 			{strike_unit: 1, spawn_sporeling: 3},
		},
		quote: '\"Did that mushroom just walk over here?\"',
	},
	wall_of_corpses:{
		name: 				'wall of corpses',
		type: 				'structure',
		subtypes: 			['wall','horror'],
		color: 				['colorless'],
		theme: 				[],
		craft_theme: 		[],
		pick_chance: 		1,
		time: 				1,
		image: 				'cards/wall_of_corpses.jpg',
		power: 				false,
		armor: 				0,
		health: 			8,
		abilities: 			{fearful_aura: 1},
		hero_version: 			{
			theme: 				['retreat_ability','seek_ability','discard_enemy_ability','fear_ability'],
			not_theme: 			['slow_unit','ally_hero_damaged_proc_ability','type_structure'],
			power: 				false,
			armor: 				0,
			health: 			40,
			abilities: 			{fearful_aura: 1, regenerates: 1},
		},
		quote: '\"They said they missed their fathers and brothers during the Great War... So, we brought them back. All of them.\"<br/><br/>Credit: Pyrothecat',
	},
	wall_of_thorns:{
		name: 				'wall of thorns',
		type: 				'structure',
		subtypes: 			['wall','plant'],
		color: 				['colorless'],
		theme: 				[],
		not_theme: 			[],
		craft_theme: 		[],
		pick_chance: 		1,
		time: 				1,
		image: 				'cards/wall_of_thorns.jpg',
		power: 				false,
		armor: 				0,
		health: 			6,
		abilities: 			{thorns: 1},
		hero_version: 			{
			theme: 				['subtype_plant','ally_hero_damaged_proc_ability','buff_hero_ability','fragile_ability'],
			not_theme: 			['summon_creature_ability','subtype_food','subtype_potion','empower_hero_ability','fear_ability','grant_stealth_ability','fortify_ability','damaging_hero','empower_ally_ability','poison_ability','doom_ability'],
			power: 				false,
			armor: 				0,
			health: 			40,
			abilities: 			{thorns: 2, regenerates: 1},
		},
		quote: '\"Be careful! It\'s prickly.\"',
	},
	wall_of_vines:{
		name: 				'wall of vines',
		type: 				'structure',
		subtypes: 			['wall','plant'],
		color: 				['colorless'],
		theme: 				[],
		not_theme: 			[],
		craft_theme: 		[],
		pick_chance: 		1,
		time: 				1,
		image: 				'cards/wall_of_vines.jpg',
		power: 				false,
		armor: 				0,
		health: 			7,
		abilities: 			{trap: 5, regenerates: 1},
		hero_version: 			{
			theme: 				['grant_regeneration_ability','stun_ability','subtype_plant'],
			not_theme: 			['empower_hero_ability','damaging_hero','subtype_rogue'],
			power: 				false,
			armor: 				0,
			health: 			40,
			abilities: 			{trap: 4, regenerates: 1},
		},
		quote: '\"We cut it down, but it grew right back!\"',
	},
	wanderer:{
		name: 				'wanderer',
		type: 				'creature',
		subtypes: 			['human','rogue'],
		color: 				['colorless'],
		theme: 				[],
		craft_theme: 		[],
		pick_chance: 		1,
		time: 				1,
		image: 				'cards/wanderer.jpg',
		image_position: 	'top',
		power: 				2,
		armor: 				0,
		health: 			2,
		abilities: 			{run_away: 1, striking_entry: 1, strike: 1, coward: 1},
		hero_version: 			{
			theme: 				['buff_hero_ability','retreat_ability'],
			not_theme: 			['no_power_creature','type_structure','damaging_hero'],
			power: 				1,
			armor: 				0,
			health: 			40,
			abilities: 			{strike_unit: 1, empower_arrivals: 10, evade: 3},
		},
		quote: '\"The forest will give me cover.\"',
	},
	warden:{
		name: 				'warden',
		type: 				'creature',
		subtypes: 			['human','warrior'],
		color: 				['colorless'],
		theme: 				[],
		craft_theme: 		[],
		pick_chance: 		1,
		time: 				1,
		image: 				'cards/warden.jpg',
		image_position: 	'top',
		power: 				3,
		armor: 				0,
		health: 			6,
		abilities: 			{strike: 1, guard: 1},
		hero_version: 			{
			theme: 				['receive_damage_proc_ability'],
			not_theme: 			['type_structure','ally_hero_damaged_proc_ability','curse_ability','doom_ability'],
			power: 				2,
			armor: 				0,
			health: 			40,
			abilities: 			{strike_unit: 1, allies_guard: 1},
		},
		quote: '\"Trained to defend their hero.\"',
	},
	warding_rune:{
		name: 				'warding rune',
		type: 				'artifact',
		subtypes: 			['rune'],
		color: 				['colorless'],
		theme: 				['fragile_ability','artifact_death_proc_ability'],
		not_theme: 			[],
		craft_theme: 		[],
		pick_chance: 		1,
		time: 				1,
		image: 				'cards/warding_rune.jpg',
		power: 				false,
		armor: 				0,
		health: 			false,
		abilities: 			{counter_spell: 1},
		quote: '\"It absorbs magical energy.\"',
		max_in_deck: 		1,
	},
	warlock:{
		name: 				'warlock',
		type: 				'creature',
		subtypes: 			['human','mage','witch'],
		color: 				['colorless'],
		theme: 				[],
		craft_theme: 		[],
		pick_chance: 		1,
		time: 				1,
		image: 				'cards/warlock.jpg',
		image_position: 	'top',
		power: 				false,
		armor: 				0,
		health: 			5,
		abilities: 			{arcane_bolt: 1, cursed_aura: 1},
		hero_version: 			{
			theme: 				['curse_ability','subtype_mage'],
			not_theme: 			['empower_hero_ability','empower_ally_ability','subtype_warrior','subtype_animal','subtype_rogue','burn_ability','poison_ability','subtype_arcane'],
			power: 				false,
			armor: 				0,
			health: 			40,
			abilities: 			{arcane_bolt: 2, cursed_aura: 1},
		},
		quote: '\"He uses forbidden magic.\"',
	},
	warrior_druid:{
		name: 				'warrior druid',
		type: 				'creature',
		subtypes: 			['human','cleric','warrior'],
		color: 				['colorless'],
		theme: 				[],
		craft_theme: 		[],
		pick_chance: 		1,
		time: 				1,
		image: 				'cards/warrior_druid.jpg',
		image_position: 	'top',
		power: 				3,
		armor: 				0,
		health: 			6,
		abilities: 			{strike: 1, heal: 1, cleanse: 2},
		hero_version: 			{
			theme: 				['subtype_warrior'],
			not_theme: 			['retreat_ability','echo_ability','one_health_creature','fortify_ability','burn_ability','poison_ability'],
			power: 				2,
			armor: 				0,
			health: 			40,
			abilities: 			{strike_unit: 1, heal: 1, cleanse: 1},
		},
		quote: '\"Some warriors received their training from the druids.\"',
	},
	warrior_monk:{
		name: 				'warrior monk',
		type: 				'creature',
		subtypes: 			['human','cleric','warrior'],
		color: 				['colorless'],
		theme: 				[],
		needs_theme: 		['subtype_warrior','subtype_cleric'],
		craft_theme: 		[],
		pick_chance: 		1,
		time: 				1,
		image: 				'cards/warrior_monk.jpg',
		image_position: 	'top',
		power: 				3,
		armor: 				0,
		health: 			6,
		abilities: 			{strike: 1, bolstering_kills: 2},
		hero_version: 			{
			theme: 				['buff_hero_ability','subtype_cleric'],
			not_theme: 			['burn_ability','poison_ability','doom_ability'],
			power: 				2,
			armor: 				0,
			health: 			40,
			abilities: 			{strike_unit: 1, bolstering_kills: 2},
		},
		quote: '\"Through meditation and combat, we will endure.\"',
	},
	water_carrier:{
		name: 				'water carrier',
		type: 				'creature',
		subtypes: 			['human','villager'],
		color: 				['colorless'],
		theme: 				[],
		craft_theme: 		[],
		pick_chance: 		1,
		time: 				1,
		image: 				'cards/water_carrier.jpg',
		image_position: 	'top',
		power: 				1,
		armor: 				0,
		health: 			5,
		abilities: 			{strike: 1, cleanse: 2},
		hero_version: 			{
			theme: 				['subtype_villager'],
			power: 				1,
			armor: 				0,
			health: 			40,
			abilities: 			{strike_unit: 1, cleanse: 2},
		},
		quote: '\"Anyone want some water?\"',
	},
	well:{
		name: 				'well',
		type: 				'structure',
		subtypes: 			['wall'],
		color: 				['colorless'],
		theme: 				['type_structure'],
		craft_theme: 		[],
		pick_chance: 		1,
		time: 				1,
		image: 				'cards/well.jpg',
		power: 				false,
		armor: 				0,
		health: 			5,
		abilities: 			{cleanse: 2, heal: 1},
		hero_version: 			{
			theme: 				['subtype_villager'],
			not_theme: 			['empower_hero_ability','damaging_hero','type_structure'],
			power: 				false,
			armor: 				0,
			health: 			40,
			abilities: 			{cleanse: 2, heal: 1},
		},
		quote: '\"Refreshing, isn\'t it?\"',
	},
	wench:{
		name: 				'wench',
		type: 				'creature',
		subtypes: 			['human','villager'],
		color: 				['colorless'],
		theme: 				[],
		needs_theme: 		[],
		not_theme: 			[],
		craft_theme: 		[],
		pick_chance: 		1,
		time: 				1,
		image: 				'cards/wench.jpg',
		image_position: 	'top',
		power: 				1,
		armor: 				0,
		health: 			4,
		abilities: 			{strike: 1, enrage: 2},
		hero_version: 			{
			theme: 				['subtype_villager'],
			not_theme: 			[],
			power: 				2,
			armor: 				0,
			health: 			40,
			abilities: 			{strike_unit: 1, enrage_hv: 10},
		},
		quote: '\"Ohw, here she goes again.\"',
	},
	whirlwind:{
		name: 				'whirlwind',
		type: 				'spell',
		subtypes: 			['weather'],
		color: 				['colorless'],
		theme: 				['flying_ability','aoe','evade_ability'],
		needs_theme: 		[],
		craft_theme: 		[],
		pick_chance: 		1,
		time: 				1,
		image: 				'cards/whirlwind.jpg',
		power: 				false,
		armor: 				0,
		health: 			false,
		abilities: 			{air_blast: 2, minimum_enemies: 1},
		quote: '\"Whoosh!\"',
		max_in_deck: 		1,
	},
	widow_golemancer:{
		name: 				'widow golemancer',
		type: 				'creature',
		subtypes: 			['human','mage'],
		color: 				['colorless'],
		theme: 				['subtype_automaton'],
		craft_theme: 		[],
		pick_chance: 		1,
		time: 				1,
		image: 				'cards/widow_golemancer.jpg',
		image_position: 	'top',
		power: 				false,
		armor: 				0,
		health: 			4,
		abilities: 			{arcane_bolt: 1, bring_companion_golem: 1},
		hero_version: 			{
			theme: 				['subtype_automaton','repairing_ability','summon_structure_ability','subtype_arcane'],
			not_theme: 			['ally_takes_damage_proc_ability'],
			power: 				false,
			armor: 				0,
			health: 			40,
			abilities: 			{arcane_bolt: 1, repair: 1},
		},
		quote: '\"Since the Great War took him, she\'s carved his face into wood a hundred times. Each golem she breathes life into wears his smile - yet none ever truly smile back.\"<br/><br/>Credit: Pyrothecat',
	},
	wild_boar:{
		name: 				'wild boar',
		type: 				'creature',
		subtypes: 			['animal','hoofed'],
		color: 				['colorless'],
		theme: 				[],
		craft_theme: 		[],
		pick_chance: 		1,
		time: 				1,
		image: 				'cards/wild_boar.jpg',
		image_position: 	'left',
		power: 				2,
		armor: 				0,
		health: 			4,
		abilities: 			{charge: 1, strike: 1},
		hero_version: 			{
			theme: 				['charge_ability','grant_regeneration_ability','kill_proc_ability'],
			not_theme: 			['subtype_undead','subtype_mage','burn_ability','doom_ability','weaken_ability'],
			power: 				2,
			armor: 				0,
			health: 			40,
			abilities: 			{strike_unit: 1, enrage_hv: 10},
		},
		quote: '\"Dangerous to hunt, but they taste great.\"',
	},
	witch:{
		name: 				'witch',
		type: 				'creature',
		subtypes: 			['human','witch'],
		color: 				['colorless'],
		theme: 				[],
		craft_theme: 		[],
		pick_chance: 		1,
		time: 				1,
		image: 				'cards/witch.jpg',
		image_position: 	'top',
		power: 				1,
		armor: 				0,
		health: 			5,
		abilities: 			{strike: 1, cursed_touch: 1, cursed_aura: 1},
		hero_version: 			{
			theme: 				['curse_ability'],
			power: 				1,
			armor: 				0,
			health: 			40,
			abilities: 			{strike_unit: 1, cursed_touch: 1, cursed_aura: 1},
		},
		quote: '\"She uses the dark arts.\"',
	},
	witchs_circle:{
		name: 				'witch\'s circle',
		type: 				'spell',
		subtypes: 			['ritual'],
		color: 				['colorless'],
		theme: 				['subtype_witch'],
		craft_theme: 		[],
		pick_chance: 		1,
		time: 				1,
		image: 				'cards/witchs_circle.jpg',
		power: 				false,
		armor: 				0,
		health: 			false,
		abilities: 			{curse_all: 1, call_witch: 10},
		quote: '\"Some say there are many more.\"',
		max_in_deck: 		1,
	},
	witchs_hut:{
		name: 				'witch\'s hut',
		type: 				'structure',
		subtypes: 			['wall','witch'],
		color: 				['colorless'],
		theme: 				['type_structure','subtype_witch'],
		craft_theme: 		[],
		pick_chance: 		1,
		time: 				1,
		image: 				'cards/witchs_hut.jpg',
		power: 				false,
		armor: 				0,
		health: 			5,
		abilities: 			{call_witch: 3, cursed_aura: 1},
		hero_version: 			{
			theme: 				['heal_hero_ability','run_away_ability','hasten_ability'],
			not_theme: 			['empower_hero_ability','damaging_hero','type_add_card_to_deck_ability'],
			power: 				false,
			armor: 				0,
			health: 			40,
			abilities: 			{call_witch: 3, cursed_aura: 1},
		},
		quote: '\"A brother and sister once went in there and never came out.\"',
	},
	wombat:{
		name: 				'wombat',
		type: 				'creature',
		subtypes: 			['animal','marsupial'],
		color: 				['colorless'],
		theme: 				[],
		not_theme: 			[],
		craft_theme: 		[],
		pick_chance: 		1,
		time: 				1,
		image: 				'cards/wombat.jpg',
		power: 				1,
		armor: 				0,
		health: 			4,
		abilities: 			{strike: 1, enrage: 10},
		hero_version: 			{
			theme: 				['subtype_marsupial','heal_hero_ability','ally_takes_damage_proc_ability','kill_proc_ability','bolster_ally_ability'],
			not_theme: 			['evade_ability','poison_ability','burn_ability','one_health_creature','retreat_ability','type_structure','fear_ability','stun_ability','subtype_potion','fragile_ability'],
			power: 				2,
			armor: 				0,
			health: 			40,
			abilities: 			{strike_unit: 1, enrage_hv: 10},
		},
		quote: '\"Those have a powerful bite.\"',
	},
	word_of_breaking:{
		name: 				'word of breaking',
		type: 				'spell',
		subtypes: 			['arcane'],
		color: 				['colorless'],
		theme: 				['artifact_death_proc_ability','reclaim_ability'],
		needs_theme: 		['reclaim_ability','echo_ability'],
		craft_theme: 		[],
		pick_chance: 		1,
		time: 				1,
		image: 				'cards/word_of_breaking.jpg',
		power: 				false,
		armor: 				0,
		health: 			false,
		abilities: 			{break: 1, echo: 1, self_destruct: 1},
		quote: '\"Speak the word. See what happens.\"',
		max_in_deck: 	1,
	},
	zombie:{
		name: 				'zombie',
		type: 				'creature',
		subtypes: 			['undead'],
		color: 				['colorless'],
		theme: 				['kill_proc_ability'],
		needs_theme: 		[],
		not_theme: 			[],
		craft_theme: 		[],
		pick_chance: 		1,
		time: 				1,
		image: 				'cards/zombie.jpg',
		image_position: 	'top',
		power: 				2,
		armor: 				0,
		health: 			5,
		abilities: 			{strike: 1, feast: 1, undead: 1},
		hero_version: 			{
			theme: 				['subtype_undead','kill_proc_ability','empower_hero_ability'],
			not_theme: 			['type_structure','evade_ability','movement_ability','sacrifice_ally_ability','subtype_animal','subtype_human'],
			power: 				2,
			armor: 				0,
			health: 			40,
			abilities: 			{strike_unit: 1, feast: 1, undead: 1},
		},
		quote: '\"Brains...\"',
	},
	zombie_child:{
		name: 				'zombie child',
		type: 				'creature',
		subtypes: 			['undead'],
		color: 				['colorless'],
		theme: 				['kill_proc_ability'],
		needs_theme: 		[],
		not_theme: 			[],
		craft_theme: 		[],
		pick_chance: 		1,
		time: 				1,
		image: 				'cards/zombie_child.jpg',
		image_position: 	'top',
		power: 				1,
		armor: 				0,
		health: 			4,
		abilities: 			{strike: 1, feast: 1, undead: 1},
		hero_version: 			{
			theme: 				['subtype_undead','kill_proc_ability','empower_hero_ability'],
			not_theme: 			['type_structure','evade_ability','movement_ability','sacrifice_ally_ability','subtype_animal','subtype_human','slow_unit'],
			power: 				2,
			armor: 				0,
			health: 			40,
			abilities: 			{strike_unit: 1, feast: 1, undead: 1},
		},
		quote: '\"He used to want sweets...\"',
	},
	

	//##################################################################################################################################################################
	//########################################################## TREASURE ###############################################################################################
	//##################################################################################################################################################################
	crown:{
		name: 				'crown',
		description: 		'Passively increases all peasants gained by 1%.',
		value: 				50,
		type: 				'treasure',
		color: 				['none'],
		pick_chance: 		0,
		time: 				0,
		image: 				'cards/dream_TradingCard-2025-01-19T064030.359.jpg',
		power: 				false,
		armor: 				0,
		health: 			false,
		abilities: 			{},
		quote: '\"Wear this and they will follow you.\"',
	},
	/*cup_of_blood:{
		name: 				'cup of blood',
		description: 		'Passively increases the maximum rarity of cards sacrificed at the altar by 1%.',
		value: 				50,
		type: 				'treasure',
		color: 				['none'],
		pick_chance: 		0,
		time: 				0,
		image: 				'cards/dream_TradingCard-2025-01-19T095607.650.jpg',
		power: 				false,
		armor: 				0,
		health: 			false,
		abilities: 			{},
		quote: '\"We can always need more blood.\"',
	},*/
	enchanted_net:{
		name: 				'enchanted net',
		description: 		'Passively increases floating scraps gained by 1%.',
		value: 				25,
		type: 				'treasure',
		color: 				['none'],
		pick_chance: 		0,
		time: 				0,
		image: 				'cards/dream_TradingCard-2025-03-02T070421.769.jpg',
		power: 				false,
		armor: 				0,
		health: 			false,
		abilities: 			{},
		quote: '\"Cast the nets!\"',
	},
	endless_pouch:{
		name: 				'endless pouch',
		description: 		'Passively increases all scraps gained by 1%.',
		value: 				75,
		type: 				'treasure',
		color: 				['none'],
		pick_chance: 		0,
		time: 				0,
		image: 				'cards/dream_TradingCard-2025-01-19T061306.496.jpg',
		power: 				false,
		armor: 				0,
		health: 			false,
		abilities: 			{},
		quote: '\"It just keeps giving.\"',
	},
	gloves_of_midas:{
		name: 				'gloves of Midas',
		description: 		'Passively increases troves gained by 1%.',
		value: 				100,
		type: 				'treasure',
		color: 				['none'],
		pick_chance: 		0,
		time: 				0,
		image: 				'cards/dream_TradingCard-2025-03-02T071338.170.jpg',
		power: 				false,
		armor: 				0,
		health: 			false,
		abilities: 			{},
		quote: '\"Turns common items into treasure.\"',
	},
	golden_saddle:{
		name: 				'golden saddle',
		description: 		'Passively increases all rewards from battles by 1%.',
		value: 				250,
		type: 				'treasure',
		color: 				['none'],
		pick_chance: 		0,
		time: 				0,
		image: 				'cards/dream_TradingCard-2025-03-02T065529.311.jpg',
		power: 				false,
		armor: 				0,
		health: 			false,
		abilities: 			{},
		quote: '\"Perfect for doing long quests.\"',
	},
	loupe:{
		name: 				'loupe',
		description: 		'Passively increases all shards gained by 1%.',
		value: 				200,
		type: 				'treasure',
		color: 				['none'],
		pick_chance: 		0,
		time: 				0,
		image: 				'cards/dream_TradingCard-2025-01-19T064733.364.jpg',
		power: 				false,
		armor: 				0,
		health: 			false,
		abilities: 			{},
		quote: '\"Make those gems shine!\"',
	},
	rope_of_binding:{
		name: 				'rope of binding',
		description: 		'Passively increases the chance for loot items to drop after winning a battle by 1%.',
		value: 				150,
		type: 				'treasure',
		color: 				['none'],
		pick_chance: 		0,
		time: 				0,
		image: 				'cards/dream_TradingCard-2025-01-29T060640.618.jpg',
		power: 				false,
		armor: 				0,
		health: 			false,
		abilities: 			{},
		quote: '\"I got you!\"',
	},
	thieves_cloak:{
		name: 				'thieves\' cloak',
		description: 		'Passively increases the maximum scraps offered by merchants by 1%.',
		value: 				50,
		type: 				'treasure',
		color: 				['none'],
		pick_chance: 		0,
		time: 				0,
		image: 				'cards/dream_TradingCard-2025-03-02T070815.141.jpg',
		power: 				false,
		armor: 				0,
		health: 			false,
		abilities: 			{},
		quote: '\"I\'m sure we can make a deal.\"',
	},
	/*war_banner:{
		name: 				'war banner',
		description: 		'Passively increases the maximum rarity of summoned enemies by 1%.',
		value: 				25,
		type: 				'treasure',
		color: 				['none'],
		pick_chance: 		0,
		time: 				0,
		image: 				'cards/dream_TradingCard-2025-03-02T065910.439.jpg',
		power: 				false,
		armor: 				0,
		health: 			false,
		abilities: 			{},
		quote: '\"This should draw them out.\"',
	},*/
	
	//##################################################################################################################################################################
	//########################################################## CURRENCY ###############################################################################################
	//##################################################################################################################################################################

	/*ore:{
		name: 				'ore',
		subtypes: 			['resource'],
		value: 				1,
		months_available: 	[0,1,2,3,4,5,6,7,8,9,10,11,12],
		type: 				'material',
		color: 				['none'],
		pick_chance: 		0,
		basic_reward: 		true,
		time: 				0,
		image: 				'cards/ore.jpg',
		power: 				false,
		armor: 				0,
		health: 			false,
		abilities: 			{},
		quote: 'Used in crafting'
	},
	seeds:{
		name: 				'seeds',
		subtypes: 			['resource'],
		value: 				1,
		months_available: 	[0,1,2,3,4,5,6,7,8,9,10,11,12],
		type: 				'material',
		color: 				['none'],
		pick_chance: 		0,
		basic_reward: 		true,
		time: 				0,
		image: 				'cards/seeds.jpg',
		power: 				false,
		armor: 				0,
		health: 			false,
		abilities: 			{},
		quote: 'Used in crafting'
	},
	stone:{
		name: 				'stone',
		subtypes: 			['resource'],
		value: 				1,
		months_available: 	[0,1,2,3,4,5,6,7,8,9,10,11,12],
		type: 				'material',
		color: 				['none'],
		pick_chance: 		0,
		basic_reward: 		true,
		time: 				0,
		image: 				'cards/stone.jpg',
		power: 				false,
		armor: 				0,
		health: 			false,
		abilities: 			{},
		quote: 'Used in crafting'
	},
	water:{
		name: 				'water',
		subtypes: 			['resource'],
		value: 				1,
		months_available: 	[0,1,2,3,4,5,6,7,8,9,10,11,12],
		type: 				'material',
		color: 				['none'],
		pick_chance: 		0,
		basic_reward: 		true,
		time: 				0,
		image: 				'cards/water.jpg',
		power: 				false,
		armor: 				0,
		health: 			false,
		abilities: 			{},
		quote: 'Used in crafting'
	},
	wood:{
		name: 				'wood',
		subtypes: 			['resource'],
		value: 				1,
		months_available: 	[0,1,2,3,4,5,6,7,8,9,10,11,12],
		type: 				'material',
		color: 				['none'],
		pick_chance: 		0,
		basic_reward: 		true,
		time: 				0,
		image: 				'cards/wood.jpg',
		power: 				false,
		armor: 				0,
		health: 			false,
		abilities: 			{},
		quote: 'Used in crafting'
	},*/
	
	//##################################################################################################################################################################
	//########################################################## REWARDS ###############################################################################################
	//##################################################################################################################################################################
	
	/*flask:{
		name: 				'flask',
		value: 				25,
		type: 				'treasure',
		color: 				['none'],
		pick_chance: 		0,
		//basic_reward: 		true,
		time: 				0,
		image: 				'cards/dream_TradingCard-2024-12-21T070512.391.jpg',
		power: 				false,
		armor: 				0,
		health: 			false,
		abilities: 			{},
		quote: 'Used in alchemy'
	},*/
	/*potion_placeholder:{
		name: 				'potion',
		value: 				1,
		type: 				'potion',
		color: 				['purple'],
		pick_chance: 		0,
		time: 				0,
		image: 				'mason-jar.svg',
		power: 				false,
		armor: 				0,
		health: 			false,
		abilities: 			{},
	},*/
	shard:{
		name: 				'shard',
		value: 				5,
		months_available: 	[0,1,2,3,4,5,6,7,8,9,10,11,12],
		type: 				'currency',
		basic_reward: 		true,
		color: 				['none'],
		pick_chance: 		0,
		time: 				0,
		image: 				'cards/dream_TradingCard-2023-03-17T062225.jpg',
		power: 				false,
		armor: 				0,
		health: 			false,
		abilities: 			{},
		quote: '\"Used for upgrades.\"',
	},
	stash:{
		name: 				'stash',
		value: 				5,
		type: 				'consumable',
		basic_reward: 		true,
		color: 				['none'],
		pick_chance: 		0,
		time: 				0,
		image: 				'cards/dream_TradingCard-2024-11-30T171529.098.jpg',
		power: 				false,
		armor: 				false,
		health: 			false,
		abilities: 			{},
		reward: 			{
			type: 			'random_card',
			pick_amount: 	1,
			amount: 		1,
			min_value: 		1,
			rare_chance:   	0.1,
			description: 	'Awards 1 random card.',
			text: 			'&nbsp;',
			amount_used: 	[1,5,'all'],
		},
		/*reward: 			{
			type: 			'random_card',
			pick_amount: 	3,
			amount: 		1,
			random_amount:  4,
			min_value: 		1,
			card_type: 		'material',
			pickable: 		true,
			description: 	'Lets you pick a stack of random materials.',
			text: 			'Pick a material.',
		},*/
	},
	chest:{
		name: 				'chest',
		value: 				25,
		type: 				'consumable',
		basic_reward: 		true,
		color: 				['none'],
		pick_chance: 		0,
		time: 				0,
		image: 				'cards/dream_TradingCard-2024-12-07T074802.756.jpg',
		power: 				false,
		armor: 				false,
		health: 			false,
		abilities: 			{},
		reward: 			{
			type: 			'random_card',
			pick_amount: 	3,
			amount: 		1,
			min_value: 		10,
			rare_chance:   	10,
			pickable: 		true,
			description: 	'Awards 1 random card.',
			text: 			'&nbsp;',
			amount_used: 	[1],
		},
	},
	trove:{
		name: 				'trove',
		value: 				100,
		type: 				'consumable',
		basic_reward: 		true,
		color: 				['none'],
		pick_chance: 		0,
		time: 				0,
		image: 				'cards/dream_TradingCard-2025-01-19T055525.326.jpg',
		power: 				false,
		armor: 				false,
		health: 			false,
		abilities: 			{},
		reward: 			{
			type: 			'random_card',
			card_type: 		['treasure'],
			pick_amount: 	1,
			amount: 		1,
			min_value: 		1,
			rare_chance:   	0.1,
			//pickable: 		true,
			//all_pick_chance: true,
			description: 	'Awards 1 random treasure.',
			text: 			'&nbsp;',
			amount_used: 	[1,5,'all'],
		},
	},
	
	empty_card:{
		name: 				'',
		value: 				1,
		type: 				'',
		color: 				['none'],
		pick_chance: 		0,
		time: 				0,
		image: 				'',
		power: 				false,
		armor: 				0,
		health: 			false,
		abilities: 			{},
	},
	scraps_placeholder:{
		name: 				'scraps',
		value: 				1,
		type: 				'currency',
		color: 				['none'],
		pick_chance: 		0,
		time: 				0,
		image: 				'cards/shredded-71381_640.jpg',
		power: 				false,
		armor: 				0,
		health: 			false,
		abilities: 			{},
	},
	

}

/*add_old_cards(all_old_available_cards, 'cards_old/');
add_old_cards(all_older_available_cards, 'cards_old2/');
add_old_cards(all_oldest_available_cards, 'cards_old2a/');
unavailable_abilities = sortObj(unavailable_abilities);
console.log('unavailable abilities: ' + count_object(unavailable_abilities));
console.log(unavailable_abilities);*/

/*eachoa(all_available_cards, function(card_id, card_info){
	if(card_info['color'] == 'colorless'){all_available_cards[card_id]['color'] = ['white'];}
	if(card_info['color'][0] != undefined && card_info['color'][0] == 'colorless'){all_available_cards[card_id]['color'] = ['white'];}
	if(card_info['unique'] != undefined && card_info['unique'] == true)
	{
		all_available_cards[card_id]['color'] = ['purple'];
		all_available_cards[card_id]['max_in_deck'] = 1;
	}
	if(card_info['abilities'] != undefined && card_info['abilities']['minimum_allies'] != undefined && card_info['abilities']['minimum_allies'] < 5 && card_info['max_in_deck'] != undefined)
	{
		card_info['max_in_deck'] = 1;
		console.log(card_id);
	}
	if(card_info['abilities'] != undefined && card_info['abilities']['minimum_enemies'] != undefined && card_info['abilities']['minimum_enemies'] < 5 && card_info['max_in_deck'] != undefined)
	{
		card_info['max_in_deck'] = 1;
	}
});*/

function calculate_card_value(card_id, show_calc){
	//console.log('calculating ' + card_id);
	var current_card_value = 0;
	if(all_available_cards[card_id] == undefined){console.log(card_id)};
	if(all_available_cards[card_id]['recipe'] == undefined || show_calc != undefined || true)
	{
		if(all_available_cards[card_id]['value'] == undefined)
		{
			current_card_value = 1;
		}
		else
		{
			current_card_value = all_available_cards[card_id]['value'];
		}
		current_card_value = 1;
		//if(all_available_cards[card_id]['type'] == 'spell' || all_available_cards[card_id]['type'] == 'artifact'){current_card_value += 5;}
		current_card_value *= all_available_cards[card_id]['raw_time'] * all_available_cards[card_id]['raw_time'];
		if(current_card_value < all_available_cards[card_id]['raw_time']){current_card_value = all_available_cards[card_id]['raw_time'];}
		if(show_calc != undefined && show_calc == true){console.log('time: (' + all_available_cards[card_id]['raw_time'] + ') ' + current_card_value);}
		var ability_count = count_object(all_available_cards[card_id]['abilities']);
		/*var ability_count =  0;
		eachoa(all_available_cards[card_id]['abilities'], function(ability_id, ability_level){
			ability_count +=  0.8 + (ability_level / 5);
		});*/
		//var ability_value_factor = sqr(0.75 + (ability_count /4));
		var ability_value_factor = sqr(ability_count);
		current_card_value *= ability_value_factor;
		if(show_calc != undefined && show_calc == true){console.log('abilities: x' + ability_value_factor + ' = ' + current_card_value);}
		//current_card_value += all_available_cards[card_id]['power'];
		//current_card_value += all_available_cards[card_id]['health'] / 4;
		//current_card_value = current_card_value * (0.5 + (current_card_value / 10));
		/*if(all_available_cards[card_id]['type'] == 'spell' || all_available_cards[card_id]['type'] == 'artifact')
		{
			current_card_value = current_card_value * (1 + (current_card_value / 5));
		}
		else
		{
			current_card_value = current_card_value * (0.5 + (current_card_value / 10));
		}*/
		//if(show_calc != undefined && show_calc == true){console.log('type: ' + current_card_value);}
		/*current_card_value = current_card_value * current_card_value;
		current_card_value /= 10;
		if(show_calc != undefined && show_calc == true){console.log('correction: ' + current_card_value);}*/
		if(all_available_cards[card_id]['unique'] != undefined && all_available_cards[card_id]['unique'] == true)
		{
			current_card_value *= 2;
		}
		if(all_available_cards[card_id]['type'] == 'artifact' || all_available_cards[card_id]['type'] == 'spell')
		{
			current_card_value *= 0.9 + (10 / current_card_value);
		}
		current_card_value = Math.ceil(current_card_value);
	}
	else
	{
		if(all_available_cards[card_id]['recipe'] != undefined)
		{
			eachoa(all_available_cards[card_id]['recipe'], function(card_cost_id, card_cost_amount){
				if(all_available_cards[card_cost_id]['value'] == undefined)
				{
					all_available_cards[card_cost_id]['value'] = calculate_card_value(card_cost_id);
				}
				var cost_card_value = all_available_cards[card_cost_id]['value'];
				current_card_value += cost_card_value * card_cost_amount;
			});
			var card_info = all_available_cards[card_id];
			if(card_info['recipe'] != undefined && all_available_cards['recipe_' + card_id] == undefined && card_info['pick_chance'] > 0 && (card_info['type'] == 'creature' || card_info['type'] == 'spell' || card_info['type'] == 'structure' || card_info['type'] == 'object' || card_info['type'] == 'artifact'))
			{
				all_available_cards['recipe_' + card_id] = {
					name: 				'recipe: ' + card_info['name'],
					version: 			2,
					non_tradable: 		true,
					value: 				card_info['value'],
					type: 				'recipe',
					color: 				['yellow'],
					pick_chance: 		0,
					months_available: 	card_info['months_available'],
					time: 				0,
					image: 				card_info['image'],
					power: 				false,
					armor: 				false,
					health: 			false,
					abilities: 			{auto_learn: 1},
					recipe: 			card_id,
				};
			}
		}
	}

	if(all_available_cards[card_id]['value'] == undefined && (all_available_cards[card_id]['pick_chance'] == undefined || all_available_cards[card_id]['pick_chance'] > 0))
	{
		all_available_cards[card_id]['value'] = 1;
	}
	
	return current_card_value;
}

function find_ability(find_ability_id, hero_version){
	eachoa(all_available_cards, function(unit_id, unit){
		if(hero_version == undefined && unit['abilities'][find_ability_id] != undefined)
		{
			console.log(unit['name']);
		}
		if(hero_version != undefined && unit['hero_version'] != undefined && unit['hero_version']['abilities'][find_ability_id] != undefined)
		{
			console.log('hero: ' + unit['name']);
		}
	});
}

function count_recipe_count(card_id){
	eachoa(all_available_cards, function(unit_id, unit){
		var recipe_count = 0;
		var recipe_list = '';
		eachoa(all_available_cards, function(unit_id_2, unit_2){
			if(unit_2['recipe'] != undefined && unit_2['recipe'][unit_id] != undefined)
			{
				recipe_count++;
				recipe_list += unit_id_2 + '       ';
			}
		});
		if((recipe_count > 8 && card_id == undefined) || unit_id == card_id)
		{
			console.log(' --------------- ');
			console.log(unit_id + ': ' + recipe_count);
			console.log(recipe_list);
		}
		
	});
}

function find_used_in_recipes(min, max, color){
	if(min == undefined){min = 0;}
	if(max == undefined){max = 10000;}
	var amount_found = 0;
	eachoa(all_available_cards, function(card_id, card_info){
		if((color == undefined || match_array_values(color, card_info['color']) == true) && min <= card_info['used_in_recipes'] && max >= card_info['used_in_recipes'] && card_info['type'] != 'fragment' && card_info['type'] != 'consumable')
		{
			console.log(card_info['used_in_recipes'] + ' - ' + card_id + '(' + card_info['value'] + ')');
			amount_found++;
		}
	});
	return amount_found;
}

function check_not_used_in_recipes(){
	var min_value = 0;
	var min_card_id = '';
	var not_used_amount = 0;
	eachoa(all_available_cards, function(card_id, card_info){
		if(card_info['used_in_recipes'] == 0 && (card_info['type'] == 'creature' || card_info['type'] == 'structure' || card_info['type'] == 'artifact' || card_info['type'] == 'spell') && card_info['pick_chance'] > 0)
		{
			if(card_info['value'] < min_value || min_value == 0)
			{
				min_value = card_info['value'];
				min_card_id = card_id;
			}
			not_used_amount++;
			console.log(card_id);
		}
	});
	console.log('min value: ' + min_value + ' - ' + min_card_id);
	console.log('not used: ' + not_used_amount);
}

function show_cards_with_value(min,max,color){
	var card_count = 0;
	eachoa(all_available_cards, function(card_id, card_info){
		if((min == undefined || card_info['value'] >= min) && (max == undefined || card_info['value'] <= max) && (color == undefined || card_info['color'][0] == color))
		{
			console.log(card_id + ': ' + card_info['value']);
			card_count++;
		}
	});
	console.log('cards found: ' + card_count);
}

var namechanges = {

}

function check_card_namechanges(gamedata){
	eachoa(gamedata['owned_cards'], function(owned_card_id, owned_amount){
		eachoa(namechanges, function(old_name, new_name){
			if(owned_card_id == old_name)
			{
				if(gamedata['owned_cards'][new_name] == undefined)
				{
					gamedata['owned_cards'][new_name] = owned_amount;
				}
				else
				{
					gamedata['owned_cards'][new_name] += owned_amount;
				}
				delete gamedata['owned_cards'][old_name];
			}
		});
		if(all_available_cards[owned_card_id] == undefined)
		{
			console.log('deleting ' + owned_card_id);
			delete gamedata['owned_cards'][owned_card_id];
		}
	});
	eachoa(gamedata['known_recipes'], function(owned_card_id, owned_amount){
		eachoa(namechanges, function(old_name, new_name){
			if(owned_card_id == old_name)
			{
				if(gamedata['known_recipes'][new_name] == undefined)
				{
					gamedata['known_recipes'][new_name] = true;
				}
				delete gamedata['known_recipes'][old_name];
			}
		});
	});
	eachoa(gamedata['decks'], function(owned_deck_id, deck){
		eachoa(deck, function(card_id, card_amount){
			eachoa(namechanges, function(old_name, new_name){
				if(card_id == old_name)
				{
					if(gamedata['decks'][owned_deck_id][new_name] == undefined)
					{
						gamedata['decks'][owned_deck_id][new_name] = card_amount;
					}
					delete gamedata['decks'][owned_deck_id][old_name];
				}
			});
		});
	});

	eachoa(namechanges, function(old_name, new_name){

		//delete all_available_cards[old_name];
		
	});


	return gamedata;
}

var last_card_calculated = '';

function calc_next(show_rounded){
	if(gamedata['last_card_calculated'] != undefined)
	{
		last_card_calculated = gamedata['last_card_calculated'];
	}
	var found_next = false;
	var found_current = false;
	var last_card = '';
	eachoa(all_available_cards, function(card_id, card_info){
		if((found_current == true && found_next == false) || (last_card_calculated == '' && found_next == false))
		{
			if(card_info['type'] != 'cardback' && card_info['pick_chance'] > 0)
			{
				found_next = card_id;
			}
		}
		if(card_id == last_card_calculated)
		{
			found_current = true;
		}
		last_card = card_id;
	});
	if(last_card_calculated == last_card)
	{
		gamedata['last_card_calculated'] = '';
		last_card_calculated = '';
		calc_next();
	}
	else
	{
		last_card_calculated = found_next;
		gamedata['last_card_calculated'] = last_card_calculated;
		saveToLocalStorage();
		console.log('--- ' + found_next + ' ---');
		calculate_card_time(found_next, true);
	}	
}

function calc_last(){
	if(gamedata['last_card_calculated'] != undefined)
	{
		console.log('--- ' + gamedata['last_card_calculated'] + ' ---');
		calculate_card_time(gamedata['last_card_calculated'], true);
	}
}

function calculate_card_time(card_id, show_calc, hero_version){
	var base_hero_hp = 2;
	var card = all_available_cards[card_id];
	if(hero_version != undefined && hero_version == true && card['hero_version'] != undefined)
	{
		card = card['hero_version'];
	}
	var calculated_time = 0;
	var calculated_time_on_top = 0;
	var min_level_costs = {};

	/*if(card['power'] > 0)
	{
		calculated_time += card['power'] * 2;
	}*/
	if(card['health'] > 0 && (hero_version == undefined || hero_version == false))
	{
		calculated_time += card['health'];
		if(show_calc!=undefined){console.log('health: ' + card['health'] + ' points');}
		if(show_calc!=undefined){console.log('--- total = ' + calculated_time);}
	}
	if(card['armor'] > 0 && (hero_version == undefined || hero_version == false))
	{
		calculated_time += card['armor'] / 2;
		if(show_calc!=undefined){console.log('armor: ' + card['armor'] + ' points');}
		if(show_calc!=undefined){console.log('--- total = ' + calculated_time);}
	}
	/*if(card['health'] > 0 && hero_version != undefined && hero_version == true)
	{
		calculated_time += base_hero_hp;
		if(show_calc!=undefined){console.log('health: ' + base_hero_hp + ' points');}
		if(show_calc!=undefined){console.log('--- total = ' + calculated_time);}
	}*/

	var skill_total_factor = 1;
	var average_hits = 0;
	var average_hit_cost = 0;

	eachoa(card['abilities'], function(ability_id, ability_level){
		if(all_abilities[ability_id] == undefined){console.log(ability_id);}
		var ability = all_abilities[ability_id];
		var level_cost = 1;

		// CHECK USED
		/*all_abilities[ability_id]['used'] = true;
		eachoa(ability['effects'], function(effect_id, effect_info){
			if((effect_info['type'] == 'grant_skill' || effect_info['type'] == 'set_skill') && all_abilities[effect_info['skill_id']] != undefined)
			{
				all_abilities[effect_info['skill_id']]['used'] = true;
			}
			if(effect_info['type'] == 'random_ability')
			{
				eachoa(effect_info['ability_options'], function(option_id, ability_option){
					if(all_abilities[ability_option] != undefined)
					{
						all_abilities[ability_option]['used'] = true;
					}
				});
				
			}
		});*/
		

		if(ability['level_cost_cum'] != undefined)
		{
			var temp_level_cost = 0;
			for (var i = 1; i <= ability_level; i++) {
				temp_level_cost += i;
			}
			ability_level = temp_level_cost;
		}

		if(ability['average_hits'] != undefined)
		{
			if(ability['average_hits'] == 'ability_level')
			{
				average_hits += ability_level;
			}
			else
			{
				average_hits += ability['average_hits'];
			}
			if(show_calc!=undefined){console.log(ability_id + ': average_hits + ' + ability['average_hits'] + ' = ' + average_hits);}
		}
		if(ability['average_hit_cost_spell'] != undefined && card['type'] == 'spell')
		{
			average_hit_cost += ability['average_hit_cost_spell'] * ability_level;
			if(show_calc!=undefined){console.log(ability_id + ': average_hit_cost_spell + ' + (ability['average_hit_cost_spell'] * ability_level) + ' = ' + average_hit_cost);}
		}
		else
		{
			if(ability['average_hit_cost'] != undefined)
			{
				average_hit_cost += ability['average_hit_cost'] * ability_level;
				if(show_calc!=undefined){console.log(ability_id + ': average_hit_cost + ' + (ability['average_hit_cost'] * ability_level) + ' = ' + average_hit_cost);}
			}
		}
		
		if(ability['level_cost'] != undefined)
		{
			if(card['type'] == 'spell' && ability['level_cost_spell'] != undefined)
			{
				level_cost = ability['level_cost_spell'];
				if(show_calc!=undefined){console.log(ability_id + ': ' + ability['level_cost_spell'] + ' points (spell)');}
			}
			else
			{
				if(card['type'] == 'artifact' && ability['level_cost_artifact'] != undefined)
				{
					level_cost = ability['level_cost_artifact'];
					if(show_calc!=undefined){console.log(ability_id + ': ' + ability['level_cost_artifact'] + ' points (artifact)');}
				}
				else
				{
					level_cost = ability['level_cost'];
					if(show_calc!=undefined){console.log(ability_id + ': ' + ability['level_cost'] + ' points');}
				}
			}
			if(hero_version != undefined && hero_version == true && ability['level_cost_hero'] != undefined)
			{
				level_cost = ability['level_cost_hero'];
				if(show_calc!=undefined){console.log(ability_id + ': ' + ability['level_cost_hero'] + ' points (hero)');}
			}
			if(hero_version == undefined || hero_version == false)
			{
				if(card['type'] == 'structure' && ability['level_cost_structure'] != undefined)
				{
					level_cost = ability['level_cost_structure'];
					if(show_calc!=undefined){console.log(ability_id + ': ' + ability['level_cost_structure'] + ' points (structure)');}
				}
				if(card['type'] == 'creature' && ability['level_cost_creature'] != undefined)
				{
					level_cost = ability['level_cost_creature'];
					if(show_calc!=undefined){console.log(ability_id + ': ' + ability['level_cost_creature'] + ' points (creature)');}
				}
			}
		}
		else
		{
			console.log(ability_id + ' needs a factor, defaulting to 1');
		}
		if(ability['cost_factor'] != undefined && card[ability['cost_factor']] != undefined && (ability['cost_factor'] != 'health' || hero_version == undefined || hero_version == false))
		{
			if(ability['cost_factor'] == 'power' && card['potential_power'] != undefined)
			{
				level_cost *= card['potential_power'];
				if(show_calc!=undefined){console.log(ability_id + ': x' + card[ability['cost_factor']] + '');}
			}
			else
			{
				var cost_factor_increase = card[ability['cost_factor']];
				if(ability['cost_factor_factor'] != undefined)
				{
					cost_factor_increase = card[ability['cost_factor']] * ability['cost_factor_factor'];
					/*if(ability['cost_factor_factor'] < 1)
					{
						cost_factor_increase = (1 - ability['cost_factor_factor']) + (card[ability['cost_factor']] * ability['cost_factor_factor']);
					}
					else
					{
						cost_factor_increase = (1 - ability['cost_factor_factor']) + (card[ability['cost_factor']] * ability['cost_factor_factor']);
					}*/
					
				}
				level_cost *= cost_factor_increase;
				if(show_calc!=undefined){console.log(ability_id + ': ' + card[ability['cost_factor']] + ' x ' + ability['cost_factor'] + ' = x' + cost_factor_increase + '');}
			}
		}
		eachoa(ability['ability_level_cost_factors'], function(ability_cost_factor_id, ability_cost_factor_amount){
			if(card['abilities'][ability_cost_factor_id] != undefined)
			{
				var ability_cost_factor_result = ability_cost_factor_amount /** card['abilities'][ability_cost_factor_id]*/;
				//level_cost *= /*1 + */((ability_cost_factor_amount/* - 1*/) * card['abilities'][ability_cost_factor_id]);
				level_cost *= ability_cost_factor_result;
				if(show_calc!=undefined){console.log(ability_cost_factor_id + ': x' + ability_cost_factor_result);}
			}
		});
		if(ability['cost_factor'] != undefined && card[ability['cost_factor']] != undefined && ability['cost_factor'] == 'health' && hero_version != undefined && hero_version == true)
		{
			level_cost *= base_hero_hp;
			if(show_calc!=undefined){console.log(ability_id + ': x' + base_hero_hp);}
		}
		if(ability['cost_factor'] != undefined && ability['cost_factor'] == 'full')
		{
			if(level_cost > 0)
			{
				skill_total_factor *= 1 + (ability_level * level_cost);
				if(show_calc!=undefined){console.log(ability_id + ' full: +' + (ability_level * level_cost) + '');}
				if(show_calc!=undefined){console.log(' factor = ' + skill_total_factor);}
			}
			else
			{
				skill_total_factor /= (1 + (ability_level * (level_cost * -1)));
				if(show_calc!=undefined){console.log(ability_id + ' full: /' + (1 + (ability_level * (level_cost * -1))) + '');}
				if(show_calc!=undefined){console.log(' factor = ' + skill_total_factor);}
			}
		}
		else
		{
			if(ability['cost_on_top'] == undefined)
			{
				var total_skill_cost = ability_level * level_cost;
				if(ability['min_cost'] != undefined && ability['min_cost'] > total_skill_cost)
				{
					if(show_calc!=undefined){console.log(ability_id + ' total: ' + (total_skill_cost) + ' points');}
					if(show_calc!=undefined){console.log(ability_id + ' min cost: ' + (ability['min_cost']) + ' points');}
					if((/*test_mode == true || */show_calc!=undefined) && ability['min_cost'] > (ability_level + 1) * level_cost && (ability['cost_factor'] == undefined || (ability['cost_factor'] != 'full' && ability['cost_factor'] != 'health')))
					{
						console.log(card_id + ' could use more ' + ability_id + ' (' + level_cost + '/' + ability['min_cost'] + ') min_cost');
					}
					total_skill_cost = ability['min_cost'];
				}
				calculated_time += total_skill_cost;
				if(show_calc!=undefined){console.log(ability_id + ' total: ' + (total_skill_cost) + ' points');}
			}
			else
			{
				var total_skill_cost = ability_level * level_cost;
				if(ability['min_cost'] != undefined && ability['min_cost'] > total_skill_cost)
				{
					if(show_calc!=undefined){console.log(ability_id + ' total: ' + (total_skill_cost) + ' points');}
					if(show_calc!=undefined){console.log(ability_id + ' min cost: ' + (ability['min_cost']) + ' points');}
					if((/*test_mode == true || */show_calc!=undefined) && ability['min_cost'] > (ability_level + 1) * level_cost && (ability['cost_factor'] == undefined || (ability['cost_factor'] != 'full' && ability['cost_factor'] != 'health')))
					{
						console.log(card_id + ' could use more ' + ability_id + ' (' + level_cost + '/' + ability['min_cost'] + ') min_cost');
					}
					total_skill_cost = ability['min_cost'];
				}
				calculated_time_on_top += total_skill_cost;
				if(show_calc!=undefined){console.log(ability_id + ' total: ' + (total_skill_cost) + ' points (on top)');}
			}
		}
		if(card['type'] == 'spell' && ability['cost_adjustment_spell'] != undefined)
		{
			calculated_time += ability['cost_adjustment_spell'];
			if(show_calc!=undefined){console.log('adjustment spell: ' + ability['cost_adjustment_spell']);}
		}
		else
		{
			if(ability['cost_adjustment'] != undefined)
			{
				calculated_time += ability['cost_adjustment'];
				if(show_calc!=undefined){console.log('adjustment: ' + ability['cost_adjustment']);}
			}
		}
		if(ability['additional_levels_cost'] != undefined && ability_level > 1)
		{
			calculated_time += ability['additional_levels_cost'] * (ability_level - 1);
			if(show_calc!=undefined){console.log('additional_levels_cost: ' + (ability['additional_levels_cost'] * (ability_level - 1)));}
		}
		if(show_calc!=undefined){console.log('--- total = ' + calculated_time);}
		if(ability['cost_factor'] == undefined || (ability['cost_factor'] != 'full' && ability['cost_factor'] != 'health'))
		{
			min_level_costs[ability_id] = level_cost;
		}

	});

	if(average_hits > 0 && average_hit_cost > 0)
	{
		calculated_time += average_hits * average_hit_cost;
		if(show_calc!=undefined){console.log('average_hits: ' + average_hits);}
		if(show_calc!=undefined){console.log('average_hit_cost: ' + average_hit_cost);}
		if(show_calc!=undefined){console.log('total_hit_cost: ' + (average_hits * average_hit_cost));}
		if(show_calc!=undefined){console.log('--- total = ' + calculated_time);}
	}

	calculated_time *= skill_total_factor;
	if(skill_total_factor != 1)
	{
		if(show_calc!=undefined){console.log('total_factor: ' + skill_total_factor);}
		if(show_calc!=undefined){console.log('--- total = ' + calculated_time);}
	}

	if(calculated_time_on_top > 0)
	{
		calculated_time += calculated_time_on_top;
		if(show_calc!=undefined){console.log('total on top = ' + calculated_time_on_top);}
		if(show_calc!=undefined){console.log('--- total = ' + calculated_time);}
	}

	/*if(count_object(card['color']) == 1 && card['color'][0] == 'colorless' && (hero_version == undefined || hero_version == false))
	{
		calculated_time += 1;
		if(show_calc!=undefined){console.log('colorless: +1');}
	}*/

	if(card['type'] == 'structure' /*&& card['power'] != false*/)
	{
		calculated_time += 0.5;
		if(show_calc!=undefined){console.log('structure: +0.5');}
	}

	if(count_object(card['color']) == 2)
	{
		calculated_time -= 1;
		if(show_calc!=undefined){console.log('duocolor: -1');}
	}

	if(card['type'] == 'artifact' || card['type'] == 'spell')
	{
		if(card['type'] == 'spell')
		{
			//calculated_time /= 3;
			//if(show_calc!=undefined){console.log('spell: /3 = ' + calculated_time);}
			//calculated_time -= 6;
			//if(show_calc!=undefined){console.log('spell: -6 = ' + calculated_time);}
			/*calculated_time -= 5;
			if(show_calc!=undefined){console.log('spell: -5 = ' + calculated_time);}*/
			calculated_time = calculated_time / 2;
			if(show_calc!=undefined){console.log('spell: /2 = ' + calculated_time);}
		}
		if(card['type'] == 'artifact' && (card['selfdestructs'] == undefined || card['selfdestructs'] == false))
		{
			calculated_time *= 2;
			if(show_calc!=undefined){console.log('artifact: x2 = ' + calculated_time);}
		}
	}
	else
	{
		if(hero_version == undefined || hero_version == false)
		{
			calculated_time -= 6;
			if(show_calc!=undefined){console.log('-6 = ' + calculated_time);}
		}
	}

	/*if(card['type'] == 'spell')
	{
		calculated_time *= 0.5;
		if(show_calc!=undefined){console.log('spell: x0.25 = ' + calculated_time);}
	}*/

	if(calculated_time !== false && calculated_time < 0 && card['pick_chance'] > 0)
	{
		console.log(card_id + ' cost = ' + calculated_time);
		//calculated_time = 0;
	}
	if(calculated_time < 0){calculated_time = 0;}
	if(calculated_time !== false && calculated_time < 0.5 && card['verified'] == undefined && card['pick_chance'] > 0)
	{
		console.log(card_id + ' cost = ' + calculated_time);
		//calculated_time = 0;
	}

	if(calculated_time >= 1 && (hero_version == undefined || hero_version == false))
	{
		var high_card_cost_correction = 1 + ((calculated_time - 1) / 50);
		calculated_time = calculated_time / high_card_cost_correction;
		if(show_calc!=undefined){console.log('expensive card correction: /' + high_card_cost_correction + ' = ' + calculated_time);}
	}

	/*if(card['type'] == 'spell' && calculated_time < 1)
	{
		calculated_time = 1;
		if(show_calc!=undefined){console.log('spell correction: 1');}
	}*/

	if(/*test_mode == true || */show_calc!=undefined)
	{
		var cost_left = Math.ceil(calculated_time) - calculated_time;
		var cost_plus = calculated_time - Math.floor(calculated_time);
		var hero_text = '';
		if(hero_version != undefined && hero_version == true)
		{
			hero_text = ' hero';
		}
		if(cost_left > 0 && (hero_version == undefined || hero_version == false))
		{
			//console.log(min_level_costs);
			eachoa(min_level_costs, function(ability_key, min_level_cost){
				if(min_level_cost <= cost_left && min_level_cost > 0)
				{
					console.log(card_id + hero_text + ' could use more ' + ability_key + ' (' + min_level_cost + '/' + cost_left + ')');
				}
				if(min_level_cost <= (cost_plus * -1) && min_level_cost < 0)
				{
					console.log(card_id + hero_text + ' could use more ' + ability_key + ' (' + min_level_cost + '/' + cost_plus + ')');
				}
			});
		}
		
	}

	return calculated_time;
}

function correct_card_time(time){
	var corrected_time = Math.ceil(time / (1 + (time / 60)) );
	return corrected_time;
}

function show_time_correction(fromtime, totime){
	if(fromtime == undefined){fromtime = 1;}
	if(totime == undefined){totime = 10;}
	for (var i = fromtime; i <= totime; i++) {
		console.log(i + ' => ' + correct_card_time(i));
	}
}

var ideal_hero_hp = 60;
var hero_hp_cost_factor = 5;

var hero_subtype_themes = {
	/*rogue: 			['subtype_rogue','evade_ability'],
	clerk: 			['subtype_clerk','deck_control_ability'],
	cleric: 		['subtype_cleric','cleanse_ally_ability','heal_ally_ability'],
	mermaid: 		['subtype_mermaid'],
	reptile: 		['subtype_reptile'],
	plant: 			['subtype_plant'],
	golem: 			['subtype_golem','repairing_ability','type_structure'],
	witch: 			['subtype_witch','curse_ability'],
	mage: 			['subtype_mage'],
	undead: 		['subtype_undead'],
	elf: 			['subtype_elf'],
	goblin: 		['subtype_goblin'],
	fairy: 			['subtype_fairy'],
	warrior: 		['subtype_warrior','type_creature'],
	animal: 		['subtype_animal'],
	fungus: 		['subtype_fungus','ally_creature_death_proc_ability','ally_unit_card_played_proc_ability'],
	daemon: 		['subtype_daemon'],
	angel: 			['subtype_angel'],
	wall: 			['subtype_wall','projectile_ability'],
	aquatic: 		['subtype_aquatic'],
	ship: 			['subtype_aquatic','subtype_ship'],
	jotnar: 		['subtype_jotnar'],
	gnome: 			['subtype_gnome'],
	royal: 			['subtype_royal'],
	horror: 		['subtype_horror'],*/
}

function check_card(card_id){
	if(all_available_cards[card_id] != undefined)
	{
		var card_info = all_available_cards[card_id];
		if(card_info['color'] == 'colorless'){all_available_cards[card_id]['color'] = ['white'];}
		if(card_info['color'][0] != undefined && card_info['color'][0] == 'colorless'){all_available_cards[card_id]['color'] = ['white'];}
		if(card_info['unique'] != undefined && card_info['unique'] == true)
		{
			all_available_cards[card_id]['color'] = ['purple'];
			all_available_cards[card_id]['max_in_deck'] = 1;
		}
		if(card_info['abilities'] != undefined && card_info['abilities']['minimum_allies'] != undefined && card_info['abilities']['minimum_allies'] < 5 && card_info['max_in_deck'] == undefined)
		{
			all_available_cards[card_id]['max_in_deck'] = 1;
		}
		if(card_info['abilities'] != undefined && card_info['abilities']['minimum_enemies'] != undefined && card_info['abilities']['minimum_enemies'] < 5 && card_info['max_in_deck'] == undefined)
		{
			all_available_cards[card_id]['max_in_deck'] = 1;
		}
		/*if(old_cards[card_id] != undefined)
		{*/
			/*eachoa(racial_abilities, function(race, racial_ability){
				if(match_array_values(all_available_cards[card_id]['subtypes'], race))
				{
					if(all_available_cards[card_id]['abilities'][racial_ability] == undefined)
					{
						all_available_cards[card_id]['abilities'][racial_ability] = 1;
					}
					if(all_available_cards[card_id]['hero_version'] != undefined)
					{
						if(all_available_cards[card_id]['hero_version']['abilities'][racial_ability] == undefined)
						{
							all_available_cards[card_id]['hero_version']['abilities'][racial_ability] = 1;
						}
					}
				};
			});*/
		/*}*/
		if(card_info['time'] != undefined && card_info['time'] > 0)
		{
			all_available_cards[card_id]['raw_time'] = calculate_card_time(card_id);
			all_available_cards[card_id]['time'] = all_available_cards[card_id]['raw_time'];
		}
		if(card_info['effects'] == undefined)
		{
			all_available_cards[card_id]['effects'] = {};
		}
		if(card_info['hero_version'] != undefined)
		{
			if(card_info['hero_version']['name'] == undefined){card_info['hero_version']['name'] = card_info['name'];};
			if(card_info['hero_version']['type'] == undefined){card_info['hero_version']['type'] = card_info['type'];};
			if(card_info['hero_version']['subtypes'] == undefined){card_info['hero_version']['subtypes'] = card_info['subtypes'];};
			if(card_info['hero_version']['image'] == undefined){card_info['hero_version']['image'] = card_info['image'];};
			if(card_info['hero_version']['image_position'] == undefined && card_info['image_position'] != undefined){card_info['hero_version']['image_position'] = card_info['image_position'];};
			var hero_time = calculate_card_time(card_id, undefined, true);
			//var hero_hp = 50 - ((hero_time - 6) * 5);
			//var hero_hp = ideal_hero_hp / (hero_time / 6);
			var hero_hp = ideal_hero_hp - (hero_time * hero_hp_cost_factor) + (6 * hero_hp_cost_factor);
			if(hero_hp > ideal_hero_hp && card_info['hero_version']['verified'] == undefined)
			{
				console.log(card_id + ' hero hp: ' + hero_hp);
			}
			if(hero_hp < ideal_hero_hp/2 && card_info['hero_version']['verified'] == undefined)
			{
				console.log(card_id + ' hero hp: ' + hero_hp);
			}
			card_info['hero_version']['health'] = Math.ceil(hero_hp);
			//delete card_info['hero_version']['theme'];
			/*if(card_info['hero_version']['theme'] != undefined)
			{*/
				/*if(match_array_values(card_info['hero_version']['theme'], 'muscle') == false)
				{
					card_info['hero_version']['theme'][get_highest_key_in_object(card_info['hero_version']['theme']) + 1] = 'muscle';
				}*/
				/*if(match_array_values(card_info['hero_version']['theme'], 'defense') == false)
				{
					card_info['hero_version']['theme'][get_highest_key_in_object(card_info['hero_version']['theme']) + 1] = 'defense';
				}*/
				/*if(match_array_values(card_info['hero_version']['theme'], 'aoe') == false)
				{
					card_info['hero_version']['theme'][get_highest_key_in_object(card_info['hero_version']['theme']) + 1] = 'aoe';
				}*/

			/*}
			else
			{*/
			if(card_info['hero_version']['theme'] == undefined)
			{
				card_info['hero_version']['theme'] = {};
			}
			/*eachoa(card_info['hero_version']['subtypes'], function(subtype_key, subtype){
				if(hero_subtype_themes[subtype] != undefined)
				{
					eachoa(hero_subtype_themes[subtype], function(new_subtype_key, new_subtype)
					{
						card_info['hero_version']['theme'][count_object(card_info['hero_version']['theme'])] = new_subtype;
					});
				}
			});
			eachoa(card_info['hero_version']['abilities'], function(ability_id, ability_level){
				if(all_abilities[ability_id] != undefined && all_abilities[ability_id]['hero_tactics'] != undefined)
				{
					eachoa(all_abilities[ability_id]['hero_tactics'], function(tactic_key, tactic_id)
					{
						card_info['hero_version']['theme'][count_object(card_info['hero_version']['theme'])] = tactic_id;
					});
				}
			});
			if(count_object(card_info['hero_version']['theme']) == 0){console.log(card_id + ' has no hero theme');}
			if(card_info['hero_version']['not_theme'] == undefined && card_info['hero_version']['power'] === false)
			{
				card_info['hero_version']['not_theme'] = ['empower_hero_ability'];
			}*/
			/*}*/
		}

		if(card_info['theme'] == undefined){card_info['theme'] = {};};
		if(card_info['craft_theme'] == undefined || card_info['craft_theme'][0] == undefined){card_info['craft_theme'] = ['type_' + card_info['type']];};
		card_info['theme'][get_highest_key_in_object(card_info['theme']) + 1] = 'type_' + card_info['type'];

		if(card_info['power'] != undefined && (card_info['power'] === false && card_info['type'] == 'creature'))
		{
			card_info['theme'][get_highest_key_in_object(card_info['theme']) + 1] = 'no_power_creature';
		}
		if(card_info['health'] != undefined && (card_info['health'] === 1 && card_info['type'] == 'creature'))
		{
			card_info['theme'][get_highest_key_in_object(card_info['theme']) + 1] = 'one_health_creature';
		}
		if(card_info['time'] != undefined && card_info['time'] >= 10)
		{
			card_info['theme'][get_highest_key_in_object(card_info['theme']) + 1] = 'slow_unit';
		}

		eachoa(card_info['subtypes'], function(subtype_id, current_subtype){
			card_info['theme'][get_highest_key_in_object(card_info['theme']) + 1] = 'subtype_' + current_subtype;
			card_info['craft_theme'][get_highest_key_in_object(card_info['craft_theme']) + 1] = 'subtype_' + current_subtype;
		});

		eachoa(card_info['abilities'], function(ability_id, ability_level){
			//card_info['craft_theme'][get_highest_key_in_object(card_info['craft_theme']) + 1] = '' + ability_id + '_ability_name';
			eachoa(all_abilities[ability_id]['ability_subtypes'], function(ability_subtype_id, ability_subtype_name){
				if(match_array_values(['' + ability_subtype_name + '_ability'], card_info['theme']) == false)
				{
					card_info['theme'][get_highest_key_in_object(card_info['theme']) + 1] = '' + ability_subtype_name + '_ability';
				}
			});
			eachoa(all_abilities[ability_id]['ability_craft_subtypes'], function(ability_subtype_id, ability_subtype_name){
				if(match_array_values(['' + ability_subtype_name /*+ '_ability'*/], card_info['craft_theme']) == false && (match_array_values(not_craft_themes, ability_subtype_name) == false))
				{
					card_info['craft_theme'][get_highest_key_in_object(card_info['craft_theme']) + 1] = '' + ability_subtype_name /*+ '_ability'*/;
				}
			});
			
		});

		if(card_info['time'] != undefined && card_info['time'] > 0)
		{
			/*if(card_info['time'] < 40 && correct_card_time(card_info['time'] + 1) == correct_card_time(card_info['time']))
			{
				console.log(card_id + ' too weak');
				show_time_correction(card_info['time'],card_info['time']);
			}
			card_info['time'] = correct_card_time(card_info['time']);*/
			//card_info['time'] = Math.ceil(card_info['time'] / (1 + (card_info['time'] / 60)) );
			card_info['time'] = Math.ceil(card_info['time']);
		}
	    if(card_info['value'] == undefined && (card_info['pick_chance'] == undefined || card_info['pick_chance'] > 0))
	    {
	    	//console.log(card_info['name']);
	    	card_info['value'] = calculate_card_value(card_id);
	    }
	    if(all_available_cards['card_back_' + card_id] != undefined)
		{
			all_available_cards['card_back_' + card_id]['value'] = card_info['value'] * 25;
		}
	    var used_in_recipes = 0;
	    /*eachoa(all_available_cards, function(other_card_id, other_card_info){
	    	if(other_card_info['recipe'] != undefined && other_card_info['recipe'][card_id] != undefined)
	    	{
	    		used_in_recipes++;
	    	}
	    });*/
	    card_info['used_in_recipes'] = used_in_recipes;
	}
}


var card_check_timeouts = {};

function check_all_cards(){
	
	var cards_checked = 0;
	eachoa(all_available_cards, function(card_id, card_info){
	    /*if(card_info['version'] == undefined || card_info['version'] < 2)
	    {
	    	console.log(card_info['name'] + ' is not version 2');
	        all_available_cards[card_id]['time'] += 2;
	        if(all_available_cards[card_id]['time'] > 0)
	        {
	            all_available_cards[card_id]['time'] -= Math.floor(all_available_cards[card_id]['time'] / 5);
	        }
	    }*/
	    cards_checked++;
	    var card_checking_progress = Math.floor((cards_checked / total_available_card_count) * 100);
	   	card_check_timeouts[cards_checked] = setTimeout(function(){
		    check_card(card_id);
			$('.card_checking_progress').html(card_checking_progress + '%');
		},cards_checked / loading_speed);
	});
	//remove_unused_abilities();
}

//check_all_cards();

var all_available_boosts = {};
var all_card_backs = {};
var random_loot_drops = {};

eachoa(all_available_cards, function(card_id, card_info){
	if(card_info['basic_reward'] != undefined && card_info['basic_reward'] == true && random_loot_drops[card_id] == undefined /*match_array_values(card_id, random_loot_drops) == false*/)
	{
		random_loot_drops[card_id] = 1 / Math.sqrt(Math.sqrt(card_info['value'] * (1 + (card_info['value'] / 10))));
	}
	if(card_info['type'] == 'consumable' && card_info['reward'] != undefined && card_info['reward']['type'] != undefined && card_info['reward']['type'] == 'boost')
	{
		all_available_boosts[card_id] = card_info['boost_pick_chance'];
	}

	if(card_info['type'] == 'cardback')
	{
		all_card_backs[card_id] = card_info['image'];
	}

	if(card_info['pick_chance'] == undefined)
	{
		card_info['pick_chance'] = 0;
	}

	var no_card_back_yet = true;
	eachoa(all_card_backs, function(card_back_id, card_back_image){
		if(card_back_image == card_info['image'])
		{
			no_card_back_yet = false;
		}
	});

	if(no_card_back_yet == true && (card_info['type'] == 'creature' || card_info['type'] == 'spell' || card_info['type'] == 'structure' || card_info['type'] == 'object' || card_info['type'] == 'artifact' || card_info['type'] == 'currency' || card_info['type'] == 'treasure' || card_info['type'] == 'consumable'))
	{
		all_available_cards['card_back_' + card_id] = {
			name: 				'card back: ' + card_info['name'],
			//version: 			2,
			non_tradable: 		card_info['non_tradable'],
			value: 				card_info['value'] * 25,
			type: 				'cardback',
			color: 				['green'],
			pick_chance: 		0,
			months_available: 	card_info['months_available'],
			time: 				0,
			image: 				card_info['image'],
			power: 				false,
			armor: 				false,
			health: 			false,
			abilities: 			{},
			reward: 			{
				type: 			'card_back',
				card_back_id: 	'card_back_' + card_id,
				description: 	'Collects this card back.',
				amount_used: 	[1],
			},
		};

		if(card_info['card_back_non_tradable'] == undefined || card_info['card_back_non_tradable'] == true)
		{
			all_available_cards['card_back_' + card_id]['non_tradable'] = true;
		}

		all_card_backs['card_back_' + card_id] = card_info['image'];
	}

});

all_available_cards = sortObj(all_available_cards);
all_card_backs = sortObj(all_card_backs);

function learn_recipe(recipe_id){
	if(gamedata['known_recipes'] == undefined){gamedata['known_recipes'] = {};}
	eachoa(all_available_cards, function(card_id, card_info){
		if(card_id == recipe_id && card_info['recipe'] != undefined && card_info['type'] != 'recipe')
		{
			gamedata['known_recipes'][card_id] = true;
		}
	});
}

function learn_all_recipes(){
	if(gamedata['known_recipes'] == undefined){gamedata['known_recipes'] = {};}
	eachoa(all_available_cards, function(card_id, card_info){
		if(card_info['recipe'] != undefined && card_info['type'] != 'recipe')
		{
			gamedata['known_recipes'][card_id] = true;
		}
	});
}

function check_no_achievement_yet(card_theme, max_shown){
	var achievable_cardbacks = {};
	var shown = 1;
	eachoa(all_achievements, function(achievement_id, achievement_info){
		eachoa(achievement_info['rewards'], function(rewards_id, rewards_info){
			var reward_info_id = rewards_info['reward_id'];
			if(reward_info_id.replace('card_back_','') != reward_info_id)
			{
				achievable_cardbacks[rewards_info['reward_id']] = true;
			}
		});
	});
	eachoa(all_available_cards, function(card_id, card_info){
		if(card_info['type'] != 'cardback' && (max_shown == undefined || max_shown > shown) && achievable_cardbacks['card_back_' + card_id] == undefined && (card_theme == undefined || match_array_values(card_theme, card_info['theme'])))
		{
			shown++;
			console.log(card_id);
		}
	});
	return achievable_cardbacks;
}

function clear_unused_cardbacks(){
	achievable_cardbacks = check_no_achievement_yet(undefined, 0);
	eachoa(all_available_cards, function(card_id, card_info){
		if(card_info['type'] == 'cardback' && achievable_cardbacks[card_id] == undefined)
		{
			delete all_card_backs[card_id];
			delete all_available_cards[card_id];

		}
	});
}

function get_all_hero_themes(){
	var all_hero_themes = {};
	eachoa(all_available_cards, function(card_id, card_info){
		if(card_info['hero_version'] != undefined && card_info['hero_version']['theme'] != undefined)
		{
			eachoa(card_info['hero_version']['theme'], function(theme_id, theme_name){
				if(all_hero_themes[theme_name] == undefined)
				{
					all_hero_themes[theme_name] = 0;
				}
				all_hero_themes[theme_name]++;
			});
			
		}
	});
	return all_hero_themes;
}

function get_all_aoe_themes(){
	var all_aoe_themes = {};
	eachoa(all_available_cards, function(card_id, card_info){
		if(card_info['theme'] != undefined && match_array_values(['aoe'], card_info['theme']))
		{
			eachoa(card_info['theme'], function(theme_id, theme_name){
				if(all_aoe_themes[theme_name] == undefined)
				{
					all_aoe_themes[theme_name] = 0;
				}
				all_aoe_themes[theme_name]++;
			});
			
		}
	});
	return all_aoe_themes;
}

function get_all_artifact_themes(){
	var all_aoe_themes = {};
	eachoa(all_available_cards, function(card_id, card_info){
		if(card_info['theme'] != undefined && card_info['type'] == 'artifact')
		{
			eachoa(card_info['theme'], function(theme_id, theme_name){
				if(all_aoe_themes[theme_name] == undefined)
				{
					all_aoe_themes[theme_name] = 0;
				}
				all_aoe_themes[theme_name]++;
			});
			
		}
	});
	return all_aoe_themes;
}

function check_no_aoe_yet(show_found){
	/*var all_hero_themes = get_all_hero_themes();
	eachoa(all_hero_themes, function(theme, theme_count){
		var found_aoe = false;
		eachoa(all_available_cards, function(card_id, card_info){
			if(match_array_values(theme, card_info['theme']) && match_array_values('aoe', card_info['theme']))
			{
				if(show_found != undefined && show_found == true){console.log(theme + ' aoe found');}
				found_aoe = true;
			}
		});
		if(found_aoe == false)
		{
			console.log(theme);
		}
	});*/
	/*var all_aoe_themes = get_all_aoe_themes();
	eachoa(all_aoe_themes, function(theme, theme_count){
		var found_aoe = false;
		eachoa(all_available_cards, function(card_id, card_info){
			var hero_can_use_aoe = false;
			if(card_info['hero_version'] != undefined && card_info['hero_version']['theme'] != undefined)
			if(match_array_values(theme, card_info['hero_version']['theme']))
			{
				if(show_found != undefined && show_found == true){console.log(theme + ' aoe found');}
				found_aoe = true;
			}
		});
		if(found_aoe == false)
		{
			console.log(theme);
		}
	});*/
	var all_aoe_themes = get_all_aoe_themes();
	var good_aoe_themes = {};
	var incomplete_count = 0;
	eachoa(all_available_cards, function(card_id, card_info){	
		if(card_info['hero_version'] != undefined && card_info['hero_version']['theme'] != undefined)
		{
			var hero_can_use_aoe = false;
			var cards_used_by_hero = get_pickable_deck_cards(1, card_id);
			eachoa(cards_used_by_hero, function(used_card_id, useless_info){
				if(match_array_values('aoe',all_available_cards[used_card_id]['theme']) != false)
				{
					hero_can_use_aoe = true;
					if(show_found != undefined && show_found == true){console.log(card_id + ' uses ' + used_card_id + ' (aoe)');}
				}
			});
			/*eachoa(all_aoe_themes, function(theme, theme_count){
				if(theme != 'aoe' && match_array_values(theme, card_info['hero_version']['theme']))
				{
					hero_can_use_aoe = true;
					if(show_found != undefined && show_found == true){console.log(card_id + ' uses ' + theme + ' aoe');}
				}
			});*/
			if(hero_can_use_aoe == false)
			{
				incomplete_count++;
				console.log('Needs aoe: ' + card_id);
				eachoa(card_info['hero_version']['theme'], function(them_id, theme_name){
					if(theme_name != 'muscle' && theme_name != 'defense' && theme_name != 'aoe')
					{
						if(good_aoe_themes[theme_name] == undefined)
						{
							good_aoe_themes[theme_name] = 0;
						}
						good_aoe_themes[theme_name]++;
					}
				});
			}
		}
	});
	if(incomplete_count > 0)
	{
		console.log(good_aoe_themes);
		console.log(incomplete_count);
	}
	else
	{
		console.log('AOE: check!');
	}

}

var growth_themes = [
	'type_increase_power_ability',
	'burn_ability',
	'poison_ability',
	'curse_ability',
	'doom_ability',
	'heal_hero_ability',
	'bolster_ability',
	'reclaim_ability',
];

function check_no_growth_yet(specific_hero){
	var incomplete_count = 0;
	var good_aoe_themes = {};
	eachoa(all_available_cards, function(card_id, card_info){	
		if(card_info['hero_version'] != undefined && card_info['hero_version']['theme'] != undefined)
		{
			var current_hero_growth_cards = {};
			var hero_has_growth = 0;
			var cards_used_by_hero = get_pickable_deck_cards(1, card_id);
			eachoa(cards_used_by_hero, function(used_card_id, useless_info){
				if(match_array_values(growth_themes,all_available_cards[used_card_id]['theme']) != false)
				{
					hero_has_growth += 1;
					current_hero_growth_cards[used_card_id] = true;
				}
			});
			if(hero_has_growth < 5)
			{
				incomplete_count++;
				console.log('Needs growth: ' + card_id);
				eachoa(card_info['hero_version']['theme'], function(them_id, theme_name){
					if(theme_name != 'muscle' && theme_name != 'defense' && theme_name != 'aoe')
					{
						if(good_aoe_themes[theme_name] == undefined)
						{
							good_aoe_themes[theme_name] = 0;
						}
						good_aoe_themes[theme_name]++;
					}
				});
			}
			if(specific_hero != undefined && specific_hero == card_id)
			{
				console.log('found growth for ' + card_id);
				console.log(current_hero_growth_cards);
			}
		}
	});
	if(incomplete_count > 0)
	{
		console.log(good_aoe_themes);
		console.log(incomplete_count);
	}
	else
	{
		console.log('Growth: check!');
	}
}

function check_no_artifact_yet(show_found){
	var all_aoe_themes = get_all_artifact_themes();
	var good_aoe_themes = {};
	var incomplete_count = 0;
	eachoa(all_available_cards, function(card_id, card_info){	
		if(card_info['hero_version'] != undefined && card_info['hero_version']['theme'] != undefined)
		{
			var hero_can_use_aoe = false;
			eachoa(all_aoe_themes, function(theme, theme_count){
				if(theme != 'aoe' && match_array_values(theme, card_info['hero_version']['theme']))
				{
					hero_can_use_aoe = true;
					if(show_found != undefined && show_found == true){console.log(card_id + ' uses ' + theme + ' artifact');}
				}
			});
			if(hero_can_use_aoe == false)
			{
				incomplete_count++;
				console.log('Needs artifact: ' + card_id);
				eachoa(card_info['hero_version']['theme'], function(them_id, theme_name){
					if(theme_name != 'muscle' && theme_name != 'defense' && theme_name != 'aoe')
					{
						if(good_aoe_themes[theme_name] == undefined)
						{
							good_aoe_themes[theme_name] = 0;
						}
						good_aoe_themes[theme_name]++;
					}
				});
			}
		}
	});
	if(incomplete_count > 0)
	{
		console.log(good_aoe_themes);
		console.log(incomplete_count);
	}
	else
	{
		console.log('Artifacts: check!');
	}

}

var all_card_themes = {
	races:[
		//'subtype_dwarf',
		'subtype_elf',
		//'subtype_fairy',
		//'subtype_goblin',
		'subtype_golem',
		'subtype_human',
		//'subtype_jotnar',
		//'subtype_mermaid',
		//'subtype_wanton',
	],
	types:[
		'subtype_warrior',
		'subtype_rogue',
		//'subtype_royal',
		//'subtype_holy',
		'subtype_mage',
	],
	aflictions:[
		'burn_ability',
		'poison_ability',
		'curse_ability',
		'doom_ability',
	],
	movement:[
		//'move_ability',
		'seek_ability',
		'run_away_ability',
		'guard_ability',
		'movement_ability',
	],
	evasion:[
		//'evasion_ability',
		'flying_ability',
		'grant_stealth_ability',
		'evade_ability',
	],
	reduction:[
		'plated_ability',
		//'shield_ability',
		//'resist_fire_ability',
		'resist_magic_ability',
	],
	deck_control:[
		'draw_cards_ability',
		'hasten_ability',
		'slow_ability',
		'discard_enemy_ability',
	],
	elemental:[
		'air_ability',
		//'earth_ability',
		'fire_ability',
		'water_ability',
		'cold_ability',
		'elemental_ability',
	],
	special:[
		'reap_ability',
		//'snipe_ability',
		'stun_ability',
		'empower_ally_ability',
		'enrage_ability',
		//'gain_energy_ability',
		//'restore_hero_ability',
	],
}

function count_card_themes(themes, show_me){
	var lowest = {
		key: '',
		amount: 0,
	};
	var lowest_id = '';
	if(themes != undefined && typeof(themes) == 'string' && all_card_themes[themes] != undefined){themes = all_card_themes[themes];}
	if(themes == undefined){themes = all_card_themes;}
	eachoa(themes, function(theme_key, theme_id){
		var temp_lowest = 0;
		if(typeof(theme_id) == 'string')
		{
			temp_lowest = count_card_theme(theme_id, show_me);
			//console.log(lowest);
			if(temp_lowest > 0 && (temp_lowest < lowest['amount'] || lowest['amount'] == 0))
			{
				lowest['key'] = theme_id;
				lowest['amount'] = temp_lowest;
			}
			
		}
		else
		{
			if(show_me != undefined){console.log('---' + theme_key + '---');}
			//count_card_themes(theme_id);
			var returned_lowest = count_card_themes(theme_id, show_me);
			if(returned_lowest['amount'] > 0 && (returned_lowest['amount'] < lowest['amount'] || lowest['amount'] == 0))
			{
				lowest['key'] = returned_lowest['key'];
				lowest['amount'] = returned_lowest['amount'];
			}
		}
		
	});
	return lowest;
}

function count_card_theme(theme, show_me){
	var total_theme_count = 0;
	eachoa(all_available_cards, function(card_id, card_info){
		if(card_info['theme'] != undefined && match_array_values(card_info['theme'], theme)){
			total_theme_count++;
		};
	});
	if(show_me != undefined){console.log(theme + ': ' + total_theme_count)};
	return total_theme_count;
}

function count_all_card_themes(){
	var all_card_themes = {};
	eachoa(all_available_cards, function(card_id, card_info){
		if(card_info['theme'] != undefined){
			eachoa(card_info['theme'], function(theme_id, theme_name){
				if(theme_name != undefined && theme_name.replaceAll('type_','') == theme_name)
				{
					if(all_card_themes[theme_name] == undefined){all_card_themes[theme_name] = 0;}
					all_card_themes[theme_name]++;
				}
			});
		};
	});
	return all_card_themes;
}

function count_card_times(){
	var card_times = {};
	eachoa(all_available_cards, function(card_id, card_info){
		if((card_info['type'] == 'creature' || card_info['type'] == 'structure' || card_info['type'] == 'spell' || card_info['type'] == 'artifact') && card_info['pick_chance'] > 0)
		{
			if(card_times[card_info['time']] == undefined){card_times[card_info['time']] = 0;}
			card_times[card_info['time']]++;
		}
	});
	return card_times;
}

function count_card_subtypes(type){
	var card_subtypes = {};
	eachoa(all_available_cards, function(card_id, card_info){
		if((type == undefined || card_info['type'] == type) && (card_info['type'] == 'creature' || card_info['type'] == 'structure' || card_info['type'] == 'spell' || card_info['type'] == 'artifact') && card_info['pick_chance'] > 0)
		{
			eachoa(card_info['subtypes'], function(useless_key, current_subtype){
				if(card_subtypes[current_subtype] == undefined){card_subtypes[current_subtype] = 0;}
				card_subtypes[current_subtype]++;
			});
		}
	});
	return card_subtypes;
}

function count_quest_cards(show_result){
	var all_needed_cards = {};
	var achievement_factors = {};
	eachoa(all_chained_achievements, function(quest_id, quest_info){
		if(quest_info['check_for_suggestions'] == undefined || quest_info['check_for_suggestions'] == true)
		{
			var current_quest_proc = quest_info['objective'] + '';
			var card_needed = current_quest_proc.replaceAll('_card_played', '');
			if(current_quest_proc != card_needed && card_needed == card_needed.replaceAll('_times', ''))
			{
				all_needed_cards[card_needed] = 0;
				if(achievement_factors[card_needed] == undefined)
				{
					achievement_factors[card_needed] = quest_info['amount'] / 10;
				}
			}
		}
	});
	eachoa(all_available_cards, function(card_id, card_info){
		if(card_info['pick_chance'] == undefined || card_info['pick_chance'] > 0)
		{
			eachoa(all_needed_cards, function(needed_card_id, needed_card_amount){
				if(match_array_values(card_info['type'], needed_card_id) || match_array_values(card_info['subtypes'], needed_card_id))
				{
					all_needed_cards[needed_card_id]++;
				}
			});
		}
	});
	eachoa(all_needed_cards, function(card_id, card_amount){
		if(achievement_factors[card_id] != undefined)
		{
			all_needed_cards[card_id] /= achievement_factors[card_id];
			if(achievement_factors[card_id] != 1)
			{
				//console.log(card_id + ' factor: ' + achievement_factors[card_id]);
			}
		}
		else
		{
			//console.log(card_id + ' needs a factor');
		}
	});
	all_needed_cards = sortObj(all_needed_cards, 'value');
	if(show_result != undefined)
	{
		eachoa(all_needed_cards, function(needed_card_id, needed_card_amount){
			console.log(needed_card_id + ': ' + needed_card_amount);
		});
	}
	return all_needed_cards;
}

function count_quest_ability_cards(show_result){
	var all_needed_cards = {};
	var achievement_factors = {};
	eachoa(all_chained_achievements, function(quest_id, quest_info){
		if(quest_info['check_for_suggestions'] == undefined || quest_info['check_for_suggestions'] == true)
		{
			var current_quest_proc = quest_info['objective'] + '';
			var card_needed = current_quest_proc.replaceAll('ally_performed_', '');
			if(current_quest_proc != card_needed && card_needed == card_needed.replaceAll('_times', '') && card_needed == card_needed.replaceAll('_total', ''))
			{
				all_needed_cards[card_needed] = 0;
				if(achievement_factors[card_needed] == undefined)
				{
					achievement_factors[card_needed] = quest_info['amount'] / 10;
				}
			}
		}
	});
	eachoa(all_available_cards, function(card_id, card_info){
		if(card_info['pick_chance'] == undefined || card_info['pick_chance'] > 0)
		{
			eachoa(all_needed_cards, function(needed_card_id, needed_card_amount){
				if(match_array_values(card_info['theme'], needed_card_id + '_ability'))
				{
					all_needed_cards[needed_card_id]++;
				}
			});
		}
	});

	var temp_all_needed_cards = true_copyobject(all_needed_cards);
	//console.log(temp_all_needed_cards);

	eachoa(all_needed_cards, function(card_id, card_amount){
		if(achievement_factors[card_id] != undefined)
		{
			all_needed_cards[card_id] /= achievement_factors[card_id];
			if(achievement_factors[card_id] != 1)
			{
				//console.log(card_id + ' factor: ' + achievement_factors[card_id]);
			}
		}
		else
		{
			//console.log(card_id + ' needs a factor');
		}
	});

	all_needed_cards = sortObj(all_needed_cards, 'value');
	if(show_result != undefined)
	{
		eachoa(all_needed_cards, function(needed_card_id, needed_card_amount){
			console.log(needed_card_id + ': ' + nFormatter(needed_card_amount, 1));
		});
	}
	return all_needed_cards;
}

function suggest_new_card_based_on_quests(){
	var card_types = count_quest_cards();
	var card_abilities = count_quest_ability_cards();
	var type_picked = false;
	var subtype_picked = false;
	var ability_picked = false;
	eachoa(card_types, function(type_id, type_count){
		if(type_picked == false && (type_id == 'creature' || type_id == 'structure' || type_id == 'artifact'  || type_id == 'spell')){type_picked = type_id;}
		if(subtype_picked == false && type_id != 'creature' && type_id != 'structure' && type_id != 'artifact' && type_id != 'spell'){subtype_picked = type_id;}
	});
	eachoa(card_abilities, function(type_id, type_count){
		if(ability_picked == false){ability_picked = type_id;}
	});
	console.log(' A ' + subtype_picked + ' ' + type_picked + ' with a ' + ability_picked + ' ability');
}

function show_card_times(card_time){
	if(card_time != undefined)
	{
		eachoa(all_available_cards, function(card_id, card_info){
			if((card_info['type'] == 'creature' || card_info['type'] == 'structure' || card_info['type'] == 'spell' || card_info['type'] == 'artifact') && card_info['pick_chance'] > 0)
			{
				if(card_info['time'] == card_time)
				{
					console.log(card_id);
				}
			}
		});
	}
}

function count_card_values(){
	var all_card_values = {};
	eachoa(all_available_cards, function(card_id, card_info){
		if((card_info['pick_chance'] == undefined || card_info['pick_chance'] > 0) && (card_info['type'] == 'creature' || card_info['type'] == 'structure' || card_info['type'] == 'artifact'  || card_info['type'] == 'spell'))
		{
			if(card_info['value'] == undefined){console.log(card_id);}
			if(all_card_values[card_info['value']] == undefined){all_card_values[card_info['value']] = 0;}
			all_card_values[card_info['value']]++;
		}
	});
	return all_card_values;
}

var default_card = {
		name: 				'',
		type: 				'',
		subtypes: 			[],
		color: 				['colorless'],
		theme: 				[],
		pick_chance: 		1,
		time: 				1,
		image: 				'cards/image.jpg',
		power: 				false,
		armor: 				0,
		health: 			false,
		abilities: 			{},
		verified: 			true,
		hero_version: 			{
			theme: 				[],
			power: 				false,
			armor: 				0,
			health: 			40,
			abilities: 			{},
			verified: 			true,
		},
		quote: '\"\"',
}

function get_stat_based_on_type_and_theme(stat, type, themes, hero_version){
	var possible_powers = {};
	eachoa(all_available_cards, function(card_id, card_info){
		var matches = false;
		if(themes == undefined || count_object(themes) == 0)
		{
			matches = true;
		}
		else
		{
			eachoa(card_info['theme'], function(theme_key, theme_name){
				if(theme_name != undefined)
				{
					eachoa(themes, function(theme_key_2, theme_name_2){
						if(theme_name.indexOf(theme_name_2) !== -1)
						{
							matches = true;
						}
					});
				}
			});
		}
		if(type != undefined && card_info['type'] != type)
		{
			matches = false;
		}
		if(matches == true)
		{
			if(hero_version == undefined || hero_version == false)
			{
				if(possible_powers[card_info[stat]] == undefined)
				{
					possible_powers[card_info[stat]] = 0;
				}
				possible_powers[card_info[stat]] += 1;
			}
			else
			{
				if(card_info['hero_version'] != undefined)
				{
					if(possible_powers[card_info['hero_version'][stat]] == undefined)
					{
						possible_powers[card_info['hero_version'][stat]] = 0;
					}
					possible_powers[card_info['hero_version'][stat]] += 1;
				}
			}
		}
	});
	var chosen_power = (get_random_key_from_object_based_on_num_value(possible_powers));
	if(count_object(possible_powers) < 1){chosen_power = 'false';}
	return chosen_power;
}

function get_skills_based_on_type_and_themes(type, themes, hero_version){
	var possible_skills = {};
	var matched_cards_count = 0;
	eachoa(all_available_cards, function(card_id, card_info){
		if(card_info['type'] == type || type == undefined)
		{
			var matches = 0;
			eachoa(card_info['theme'], function(theme_key, theme_name){
				if(theme_name != undefined)
				{
					eachoa(themes, function(theme_key_2, theme_name_2){
						if(theme_name.indexOf(theme_name_2) !== -1)
						{
							matches += 1;
						}
					});
				}
			});
			if(matches > 0)
			{
				if(hero_version == undefined || hero_version == false)
				{
					eachoa(card_info['abilities'], function(ability_id, ability_level){
						if(possible_skills[ability_id] == undefined)
						{
							possible_skills[ability_id] = 0;
						}
						possible_skills[ability_id] += matches;
					});
					matched_cards_count += matches;
				}
				else
				{
					if(card_info['hero_version'] != undefined)
					{
						eachoa(card_info['hero_version']['abilities'], function(ability_id, ability_level){
						if(possible_skills[ability_id] == undefined)
						{
							possible_skills[ability_id] = 0;
						}
						possible_skills[ability_id] += matches;
					});
					matched_cards_count += matches;
					}
				}
			}
		}
	});
	eachoa(all_abilities, function(ability_id, ability_info){
		var matches = 0;
		eachoa(ability_info['ability_subtypes'], function(theme_key, theme_name){
			if(theme_name != undefined)
			{
				eachoa(themes, function(theme_key_2, theme_name_2){
					if(theme_name.indexOf(theme_name_2) !== -1)
					{
						matches += 1;
					}
				});
			}
		});
		if(matches > 0)
		{
			if(possible_skills[ability_id] == undefined)
			{
				possible_skills[ability_id] = 0;
			}
			possible_skills[ability_id] += matches;
			matched_cards_count += matches;
		}
	});
	var chosen_skills = {};
	eachoa(possible_skills, function(skill_id, skill_count){
		if(Math.random() * matched_cards_count < skill_count || skill_count > matched_cards_count / 2)
		{
			chosen_skills[skill_id] = 1;
		}
	});
	return chosen_skills;
}

function get_name_parts(theme, type){
	var all_name_parts = {};
	eachoa(all_available_cards, function(card_id, card_info){
		if(card_info['pick_chance'] > 0 && match_array_values(theme, card_info['theme']) > 0 && (type == undefined || card_info['type'] == type))
		{
			var current_card_name = card_info['name'];
			var current_name_parts = current_card_name.split(' ');
			eachoa(current_name_parts, function(useless_key, name_part){
				if(all_name_parts[name_part] == undefined){all_name_parts[name_part] = 0;}
				all_name_parts[name_part]++;
			});
		}
	});
	return all_name_parts;
}

function generate_card(name, subtypes, themes, type, image){
	var new_card = true_copyobject(default_card);
	if(image != undefined)
	{
		new_card['image'] = 'cards/' + image + '.jpg';
	}
	if(name == undefined){name = 'new card';}
	if(name != undefined){new_card['name'] = name;}

	if(type == undefined)
	{
		var all_types = {artifact:true,spell:true,creature:true,structure:true};
		type = get_random_key_from_object(all_types);
	}
	if(type != undefined){new_card['type'] = type;}
	
	if(subtypes == undefined)
	{
		var all_used_subtypes = count_card_subtypes(new_card['type']);
		var chosen_subtype = get_random_key_from_object_based_on_num_value(all_used_subtypes);
		//console.log(all_used_subtypes);
		subtypes = [chosen_subtype];
		//console.log('subtype: ' + chosen_subtype);
	}
	if(subtypes != undefined){new_card['subtypes'] = subtypes;}

	if(themes == undefined)
	{
		if(Math.random() < 1.5)
		{
			var all_card_themes = count_all_card_themes();
			var chosen_theme = get_random_key_from_object(all_card_themes);
			themes = [chosen_theme];
			console.log('theme: ' + chosen_theme);
		}
		else
		{
			var least_used_theme = count_card_themes();
			themes = [least_used_theme['key']];
			console.log('theme: ' + least_used_theme['key']);
		}
	}

	var all_name_parts = get_name_parts(themes, type);
	if(count_object(all_name_parts) < 3){all_name_parts = get_name_parts(themes);}
	//console.log(all_name_parts);
	if(count_object(all_name_parts) > 1)
	{
		var first_name_part = get_random_key_from_object(all_name_parts);
		delete all_name_parts[first_name_part];
		new_card['name'] = first_name_part + ' ' + get_random_key_from_object(all_name_parts);
	}

	var chosen_power = get_stat_based_on_type_and_theme('power',type, themes, false);
	if(type == 'creature' && chosen_power == 'false')
	{
		chosen_power = get_stat_based_on_type_and_theme('power',type, undefined, false);
	}
	if(chosen_power != 'false'){new_card['power'] = parseInt(chosen_power);}
	var chosen_health = get_stat_based_on_type_and_theme('health',type, themes, false);
	if((type == 'creature' || type == 'structure') && chosen_health == 'false')
	{
		chosen_health = get_stat_based_on_type_and_theme('health',type, undefined, false);
	}
	if(chosen_health != 'false'){new_card['health'] = parseInt(chosen_health);}
	var chosen_abilities = get_skills_based_on_type_and_themes(type, themes, false);
	if(count_object(chosen_abilities) == 0){chosen_abilities = get_skills_based_on_type_and_themes(undefined, themes, false);}
	eachoa(chosen_abilities, function(ability_id, ability_level){
		new_card['abilities'][ability_id] = 1;
	});

	if(type == 'creature' || type == 'structure')
	{
		var chosen_power = get_stat_based_on_type_and_theme('power',type, themes, true);
		if(chosen_power != 'false'){new_card['hero_version']['power'] = parseInt(chosen_power);}
		
		eachoa(subtypes, function(subtypes_id, subtype_name){
			new_card['hero_version']['theme'][get_highest_key_in_object(new_card['hero_version']['theme']) +1] = 'subtype_' + subtype_name;
		});
		var chosen_abilities = get_skills_based_on_type_and_themes(type, themes, true);
		eachoa(chosen_abilities, function(ability_id, ability_level){
			new_card['hero_version']['abilities'][ability_id] = 1;
			var temp_ability_subtypes = {};
			eachoa(all_abilities[ability_id]['ability_subtypes'], function(ability_subtype_key, ability_subtype_name){
				temp_ability_subtypes[ability_subtype_name] = true;
			});
			eachoa(temp_ability_subtypes, function(ability_subtype_name, ability_subtype_count){
				new_card['hero_version']['theme'][get_highest_key_in_object(new_card['hero_version']['theme']) +1] = ability_subtype_name + '_ability';
			});
			
		});
		//new_card['hero_version']['theme'] = themes;
		
	}
	else
	{
		delete new_card['hero_version'];
	}


	$('.upgrades_container').html(name.replaceAll(' ','_') + ':{<br/>' + parse_card_object(new_card) + '},');
	all_available_cards['temp_card'] = true_copyobject(new_card);
	check_card('temp_card');
	console.log(new_card);
	show_card_details('temp_card');
}

function parse_card_object(card, newline){
	var parsed_object = '';
	eachoa(card, function(stat_id, stat){
		var parsed_stat_id = parseInt(stat_id);
		if(parsed_stat_id != stat_id)
		{
			parsed_object+= stat_id + ': ';
		}
		if(typeof(stat) == 'object')
		{
			if(stat_id == 'hero_version')
			{
				parsed_object+= '{<br/>' + parse_card_object(stat, true) + '},';
			}
			else
			{
				if(stat[0] == undefined && stat[1] == undefined)
				{
					parsed_object+= '{' + parse_card_object(stat, false) + '},';
				}
				else
				{
					parsed_object+= '[' + parse_card_object(stat, false) + '],';
				}
			}
			if(newline == undefined || newline == true){parsed_object+='<br/>';}
		}
		if(typeof(stat) == 'number')
		{
			parsed_object+= stat + ', ';
			if(newline == undefined || newline == true){parsed_object+='<br/>';}
		}
		if(typeof(stat) == 'string')
		{
			parsed_object+= '\'' + stat + '\', ';
			if(newline == undefined || newline == true){parsed_object+='<br/>';}
		}
	});
	return parsed_object;
}

function show_peasant_recipes(){
	var prec = 0;
	eachoa(all_available_cards, function(card_id, card_info){
		if(card_info['recipe'] != undefined && card_info['recipe']['peasant'] != undefined && count_object(card_info['recipe']) < 2)
		{
			console.log(card_id);
			prec++;
		}
	});
	console.log(prec);
}

function show_no_recipe(){
	var prec = 0;
	eachoa(all_available_cards, function(card_id, card_info){
		if(card_info['recipe'] == undefined && card_info['pick_chance'] > 0)
		{
			console.log(card_id);
			prec++;
		}
	});
	console.log(prec);
}

function generate_all_recipes(){
	var cards_checked = 0;
	eachoa(all_available_cards, function(card_id, card_info){
		cards_checked++;
	    var card_checking_progress = Math.floor((cards_checked / total_available_card_count) * 100);
	   	card_check_timeouts[cards_checked] = setTimeout(function(){
		
			if(card_info['recipe'] == undefined && card_info['pick_chance'] > 0 && (card_info['type'] == 'creature' || card_info['type'] == 'spell' || card_info['type'] == 'structure' || card_info['type'] == 'object' || card_info['type'] == 'artifact'))
			{
				var card_recipe = generate_recipe(card_id);
				if(count_object(card_recipe) > 0)
				{
					card_info['recipe'] = card_recipe;
				}
			}

			if(card_info['recipe'] != undefined && card_info['pick_chance'] > 0 && (card_info['type'] == 'creature' || card_info['type'] == 'spell' || card_info['type'] == 'structure' || card_info['type'] == 'object' || card_info['type'] == 'artifact'))
			{
				all_available_cards['recipe_' + card_id] = {
					name: 				'recipe: ' + card_info['name'],
					version: 			2,
					non_tradable: 		true,
					value: 				card_info['value'],
					type: 				'recipe',
					color: 				['yellow'],
					pick_chance: 		0,
					months_available: 	card_info['months_available'],
					time: 				0,
					image: 				card_info['image'],
					power: 				false,
					armor: 				false,
					health: 			false,
					abilities: 			{auto_learn: 1},
					recipe: 			card_id,
				};
			}
			$('.recipe_generation_progress').html(card_checking_progress + '%');
		},cards_checked / loading_speed);
	});
	
}

function generate_recipe(card_id, cost_left, current_recipe, subtypes_left){
	var original_cost_left = cost_left + 0;
	if(all_available_cards[card_id] != undefined)
	{
		var current_card = all_available_cards[card_id];
		var possible_costs = {};
		var best_match = 0;
		var best_match_id = '';
		var recipe_size = count_object(current_recipe);
		if(cost_left == undefined)
		{
			cost_left = current_card['value'] + 0;
		}
		if(current_recipe == undefined)
		{
			current_recipe = {};
		}
		if(subtypes_left == undefined || count_object(subtypes_left) == 0)
		{
			subtypes_left = true_copyobject(current_card['subtypes']);
		}
		eachoa(subtypes_left, function(subtype_key, current_subtype){
			if(current_subtype == 'human')
			{
				delete subtypes_left[subtype_key];
			}
		});
		
		eachoa(all_available_cards, function(cost_id, cost_info){
			if((cost_info['value'] < cost_left) && (recipe_size > 0 || cost_info['value'] <= all_available_cards[card_id]['value'] * 0.9 || all_available_cards[card_id]['value'] < 10) && cost_info['pick_chance'] > 0 && current_recipe[cost_id] == undefined)
			{
				var matched_amount = (match_array_values(current_card['craft_theme'], cost_info['craft_theme'], true));
				matched_amount *= matched_amount;
				var subtype_match = match_array_values(subtypes_left, cost_info['subtypes'], true) * 1;
				if(subtype_match > 0)
				{
					matched_amount *= (subtype_match + 0);
				}
				var value_percent = (cost_info['value'] / current_card['value']);
				matched_amount *= value_percent;
				if(matched_amount > 0 && cost_info['used_in_recipes'] != undefined && cost_info['used_in_recipes'] > 0)
				{
					matched_amount /= sqr(sqr(sqr(5 + (cost_info['used_in_recipes'] /** recipe_size*/))));
				}
				if(matched_amount > 0 && (cost_info['used_in_recipes'] == undefined || cost_info['used_in_recipes'] == 0))
				{
					matched_amount *= 5;
				}
				if((matched_amount > 0 && matched_amount >= /*sqr*/(recipe_size * 0.25)) || (count_object(current_recipe) < 2 && matched_amount > 0))
				{
					possible_costs[cost_id] = matched_amount;
				
					if(matched_amount > best_match || (all_available_cards[best_match_id] != undefined && matched_amount == best_match && all_available_cards[cost_id]['value'] > all_available_cards[best_match_id]['value']))
					{
						best_match = matched_amount;
						best_match_id = cost_id;
					}
				}
			}
		});
		if(count_object(possible_costs) > 0)
		{
			let sortedObject = Object.fromEntries(
			    Object.entries(possible_costs).sort(([, a], [, b]) => b - a)
			);
			//console.log(sortedObject);
			possible_costs = sortedObject;
			eachoa(possible_costs, function(possible_cost_id, possible_cost_chance){
				if(cost_left > 1 && all_available_cards[possible_cost_id] != undefined && all_available_cards[possible_cost_id]['value'] < (cost_left * 0.9) && count_object(current_recipe) < 4 && (count_object(current_recipe) < 2 || all_available_cards[possible_cost_id]['value'] > Math.ceil(all_available_cards[card_id]['value'] / 100)))
				{
					var cost_amount = Math.floor((cost_left * 0.9) / all_available_cards[possible_cost_id]['value']);
					cost_left -= cost_amount * all_available_cards[possible_cost_id]['value'];
					current_recipe[possible_cost_id] = cost_amount;
					if(all_available_cards[possible_cost_id]['used_in_recipes'] == undefined){all_available_cards[possible_cost_id]['used_in_recipes'] = 0;}
					all_available_cards[possible_cost_id]['used_in_recipes']++;
				}
			});
		}
		else
		{
			if(count_object(current_recipe) == 0 && cost_left > 0 && current_recipe['peasant'] == undefined && card_id != 'peasant' && all_available_cards[card_id]['value'] < 10)
			{
				current_recipe['peasant'] = Math.ceil(cost_left / 1.25);
				if(all_available_cards['peasant']['used_in_recipes'] == undefined){all_available_cards['peasant']['used_in_recipes'] = 0;}
				all_available_cards['peasant']['used_in_recipes']++;
			}
			
		}
		return current_recipe;
	}
}

function find_cards_not_used_in_recipe(value_max, value_min, show_each){
	if(value_max == undefined){value_max = 100000000;}
	if(value_min == undefined){value_min = 0;}
	var not_used_amount = 0;
	eachoa(all_available_cards, function(card_id, card_info){
		if(card_info['pick_chance'] > 0 && (card_info['used_in_recipes'] == undefined || card_info['used_in_recipes'] == 0) && card_info['value'] <= value_max && card_info['value'] >= value_min)
		{
			if(show_each != undefined && show_each == true)
			{
				console.log(card_id + ', value: ' + card_info['value']);
			}
			not_used_amount++;
		}
	});
	return(not_used_amount);
}

function set_all_enemy_deck_cards(card_id){
	eachoa(gamedata['current_summon']['deck'], function(card_key, card_info){
		gamedata['current_summon']['deck'][card_key]['card_id'] = card_id;
	});
}

function check_unused_abilities(card_type, show_unused){
	if(card_type != undefined){console.log('checking ' + card_type + ' for unused abilities');}
	var unused_amount = 0;
	eachoa(all_abilities, function(ability_id, ability_info){
		if(ability_info['not_used'] == undefined)
		{
			var ability_used = false;
			eachoa(all_available_cards, function(card_id, card_info){
				if(card_type == undefined || card_type == card_info['type'])
				{
					if(card_info['abilities'][ability_id] != undefined || (card_info['hero_version'] != undefined && card_info['hero_version']['abilities'][ability_id] != undefined))
					{
						ability_used = true;
					}
				}
			});
			if(ability_used == false)
			{
				unused_amount += 1;
				if(show_unused != undefined && show_unused == true)
				{
					console.log(ability_id);
				}
			}
		}
	});
	return unused_amount;
}

function check_deck_building(){
	check_no_aoe_yet();
	check_no_artifact_yet();
	var not_used = find_cards_not_used_in_recipe(500);
	if(not_used > 0)
	{
		not_used = find_cards_not_used_in_recipe(500, 0, true);
	}
}

function check_double_card_images(){
	eachoa(all_available_cards, function(card_id, card_info){
		var current_card_image = '';
		if(card_info['type'] != 'cardback' && card_info['type'] != 'recipe' && card_info['image'] != undefined)
		{
			current_card_image = get_card_image_filename(card_id);
		}
		if(current_card_image != '')
		{
			eachoa(all_available_cards, function(card_id_2, card_info_2){
				if(card_id != card_id_2 && card_info_2['type'] != 'cardback' && card_info_2['type'] != 'recipe' && card_info_2['image'] != undefined)
				{
					var next_card_image = get_card_image_filename(card_id_2);
					if(current_card_image == next_card_image && count_object(current_card_image.split('-')) > 1)
					{
						console.log(card_id + ' has the same image as ' + card_id_2 + ' (' + current_card_image + ')');
					}
				}
			});
		}
	});
}

function get_card_image_filename(card_id){
	var current_card_image = '';
	if(all_available_cards[card_id] != undefined && all_available_cards[card_id]['image'] != undefined)
	{
		current_card_image = all_available_cards[card_id]['image'] + '';
		current_card_image = current_card_image.split('/');
		var last_key = count_object(current_card_image) - 1;
		current_card_image = current_card_image[last_key];
	}
	return current_card_image;
}

function get_base_material_needs_recipes(base_material_value, base_material_value_max, show_peasants, once_only){
	if(base_material_value_max == undefined){base_material_value_max = base_material_value;}
	if(once_only == undefined){once_only = false;}
	var base_materials = {};
	var base_recipes = {};
	var materials_used = {};
	var needed_recipes = {};
	eachoa(all_available_cards, function(card_id, card_info){
		/*if(card_info['type'] == 'material' || card_id == 'peasant')*/
		if(card_info['type'] != 'recipe' && ((base_material_value == undefined && card_info['type'] == 'material') || (base_material_value != undefined && card_info['value'] >= base_material_value && card_info['value'] <= base_material_value_max) || (show_peasants != undefined && show_peasants == true && card_id == 'peasant')))
		{
			base_materials[card_id] = true;
		}
	});
	eachoa(base_materials, function(material_id_1, useless_info_1){
		eachoa(base_materials, function(material_id_2, useless_info_2){
			var recipe_found = false;
			if(material_id_1 != material_id_2)
			{
				var base_recipes_found = {};
				eachoa(all_available_cards, function(possible_recipe_id, possible_recipe_info){
					if(possible_recipe_info['type'] != 'recipe' && possible_recipe_info['recipe'] != undefined)
					{
						if(count_object(possible_recipe_info['recipe']) >= 2 && possible_recipe_info['recipe'][material_id_1] != undefined && possible_recipe_info['recipe'][material_id_2] != undefined)
						{
							recipe_found = true;
							base_recipes_found[possible_recipe_id] = true_copyobject(possible_recipe_info['recipe']);
							base_recipes[possible_recipe_id] = true_copyobject(possible_recipe_info['recipe']);
							if(materials_used[material_id_1] == undefined){materials_used[material_id_1] = 0;}
							if(materials_used[material_id_2] == undefined){materials_used[material_id_2] = 0;}
							materials_used[material_id_1] += 1;
							materials_used[material_id_2] += 1;
						}
					}
				});

				if(count_object(base_recipes_found) > 1)
				{
					console.log('double recipes found!');
					console.log(base_recipes_found);
				}
			
				if(recipe_found == false)
				{
					var allready_needed = false;
					if(once_only == true)
					{
						if(materials_used[material_id_1] != undefined || materials_used[material_id_2] != undefined)
						{
							allready_needed = true;
							eachoa(needed_recipes, function(needed_recipe_id, needed_recipe){
								if((materials_used[material_id_1] != undefined && needed_recipe[material_id_1] != undefined) || (materials_used[material_id_2] != undefined && needed_recipe[material_id_2] != undefined))
								{
									delete needed_recipes[needed_recipe_id];
								}
							});
						}
					}
					if(allready_needed == false)
					{
						eachoa(needed_recipes, function(needed_id, needed_info){
							if(needed_info[material_id_1] != undefined && needed_info[material_id_2] != undefined){
								allready_needed = true;
							}
						});
					}
					if(allready_needed == false)
					{
						var new_needed_recipes_key = get_highest_key_in_object(needed_recipes) + 1;
						needed_recipes[new_needed_recipes_key] = {};
						needed_recipes[new_needed_recipes_key][material_id_1] = true;
						needed_recipes[new_needed_recipes_key][material_id_2] = true;
					}
				}
			}
		});
	});
	console.log(base_recipes);
	console.log(needed_recipes);
	if(once_only == true)
	{
		console.log(materials_used);
	}
}

function check_all_pickable_deck_cards(min_amount, max_amount, look_for_card){
	var all_chosen_cards = {};
	var any_found = false;
	eachoa(all_available_cards, function(card_id, card_info){
		if(card_info['hero_version'] != undefined)
		{
			var possible_picks = get_pickable_deck_cards(1, card_id);
			eachoa(possible_picks, function(card_id_2, card_pickable){
				if(all_chosen_cards[card_id_2] == undefined){all_chosen_cards[card_id_2] = 0;}
				all_chosen_cards[card_id_2]++;
				if(look_for_card != undefined && look_for_card == card_id_2)
				{
					console.log(card_id + ' uses ' + card_id_2);
				}
			});

			var pick_count = count_object(possible_picks);
			if(pick_count < min_amount)
			{
				any_found = true;
				console.log(card_id + ': ' + pick_count);
			}
			if(pick_count > max_amount)
			{
				any_found = true;
				console.log(card_id + ': ' + pick_count);
			}
		}
	});
	console.log('picked totals');
	console.log(all_chosen_cards);
	eachoa(all_available_cards, function(card_id, owned_amount){
		if(all_available_cards[card_id]['pick_chance'] > 0)
		{
			if(all_available_cards[card_id]['type'] == 'creature' || all_available_cards[card_id]['type'] == 'structure' || all_available_cards[card_id]['type'] == 'artifact' || all_available_cards[card_id]['type'] == 'spell')
			{
				if(all_chosen_cards[card_id] == undefined)
				{
					console.log('unpicked: ' + card_id);
				}
			}
		}
	});
	if(any_found == false)
	{
		console.log('Deck counts: check!');
	}
}

function get_used_by_heroes(look_for_card){
	var all_chosen_cards = {};
	eachoa(all_available_cards, function(card_id, card_info){
		if(card_info['hero_version'] != undefined)
		{
			if(card_info['hero_deck'] == undefined)
			{
				card_info['hero_deck'] = get_pickable_deck_cards(1, card_id);
			}
			//var possible_picks = get_pickable_deck_cards(1, card_id);
			if(look_for_card != undefined){
				eachoa(card_info['hero_deck'], function(card_id_2, card_pickable){
					if(look_for_card != undefined && look_for_card == card_id_2)
					{
						all_chosen_cards[card_id] = true;
					}
				});
			}
		}
	});
	return all_chosen_cards;
}

function show_used_by_heroes(card_id){
	if(all_available_cards[card_id] != undefined)
	{
		var used_by_list = '<div class="used_by_list">';
		var used_by_heroes = get_used_by_heroes(card_id);
		used_by_list += '<span class="used_by_title">' + capitalizeFirstLetter(all_available_cards[card_id]['name']) + '</span><br/>used by:<br/><br/>';
		eachoa(used_by_heroes, function(hero_id, used){
			if(gamedata['owned_cards'][hero_id] == undefined)
			{
				used_by_list += '<span class="unowned_used_by_hero">' + capitalizeFirstLetter(all_available_cards[hero_id]['name']) + '</span><br/>';
			}
			else
			{
				used_by_list += '<span>' + capitalizeFirstLetter(all_available_cards[hero_id]['name']) + '</span><br/>';
			}
		});
		used_by_list += '</div>';
		setTimeout(function(){
			$('.detail_overlay').removeClass('hidden');
			$('.detail_overlay .card_detail').html(used_by_list);
		},10);
	}
}

function get_used_by_most_heroes(){
	var max_used = 0;
	var max_used_card = false;
	eachoa(all_available_cards, function(card_id, card_info){
		if(all_available_cards[card_id]['used_by_hero_count'] == undefined)
		{
			all_available_cards[card_id]['used_by_hero_count'] = count_object(get_used_by_heroes(card_id));
		}
		if(all_available_cards[card_id]['used_by_hero_count'] > max_used)
		{
			max_used = all_available_cards[card_id]['used_by_hero_count'] + 0;
			max_used_card = card_id;
		}
	});
	console.log(max_used_card + ' is used by ' + max_used + ' heroes');
}

function do_all_checks(min_deck_count, max_deck_count){
	if(min_deck_count == undefined){min_deck_count = 15;}
	if(max_deck_count == undefined){max_deck_count = 30;}
	check_all_pickable_deck_cards(min_deck_count,max_deck_count);
	check_no_growth_yet();
	check_no_aoe_yet();
	check_no_artifact_yet();
}