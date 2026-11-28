
(function (Scratch) {
    'use strict';

    const make_label = (text) => ({
        blockType: 'label',
        text: text,
    })

    class RobotInventor {
        getInfo() {
            return {
                id: 'robotinvetor',
                name: 'Robot Invetor',
                color1: '#0000ff',

                blocks: [
                    make_label('connecting'),
                    {
                        opcode: 'connect',
                        blockType: Scratch.BlockType.COMMAND,
                        text: 'connect to hub',
                    },
                    {
                        opcode: 'disconnect',
                        blockType: Scratch.BlockType.COMMAND,
                        text: 'disconnect to hub',
                    },
                    '---',
                    {
                        opcode: 'connected',
                        blockType: Scratch.BlockType.BOOLEAN,
                        text: 'hub connected?',
                    },
                    make_label('motors'),
                    {
                        opcode: 'pos',
                        blockType: Scratch.BlockType.REPORTER,
                        text: 'position of motor [PORT]',
                        arguments: {
                            PORT: {
                                type: Scratch.ArgumentType.STRING,
                                defaultValue: 'A',
                                menu: 'ports'
                            }
                        }
                    },
                    {
                        opcode: 'move_motor',
                        blockType: Scratch.BlockType.REPORTER,
                        text: 'move motor [PORT] for [AMOUNT] [UNITS] at [SPEED]% speed',
                        arguments: {
                            PORT: {
                                type: Scratch.ArgumentType.STRING,
                                defaultValue: 'A',
                                menu: 'ports'
                            },
                            AMOUNT: {
                                type: Scratch.ArgumentType.NUMBER,
                                defaultValue: 90,
                            },
                            UNITS: {
                                type: Scratch.ArgumentType.STRING,
                                defaultValue: 'degrees'
                            },
                            SPEED: {
                                type: Scratch.ArgumentType.NUMBER,
                                defaultValue: 100
                            }

                        }
                    },
                    {
                        opcode: 'move_motor_to_pos',
                        blockType: Scratch.BlockType.COMMAND,
                        text: 'move motor [PORT] to position [POS] at [SPEED]% speed',
                        arguments: {
                            PORT: {
                                type: Scratch.ArgumentType.STRING,
                                defaultValue: 'A',
                                menu: 'ports'
                            },
                            POS: {
                                type: Scratch.ArgumentType.ANGLE,
                                defaultValue: 90
                            },
                            SPEED: {
                                type: Scratch.ArgumentType.NUMBER,
                                defaultValue: 100
                            }

                        }
                    },
                    make_label("light matix"),
                    {
                        opcode: 'light_up',
                        blockType: Scratch.BlockType.COMMAND,
                        text: 'light up matrix with [MATRIX]',
                        arguments: {
                            MATRIX: {
                                type: Scratch.ArgumentType.MATRIX,
                                defaultValue: '1111110101001000010001110',
                            }
                        }
                    },
                    {
                        opcode: 'light_up_for_sec',
                        blockType: Scratch.BlockType.COMMAND,
                        text: 'light up matrix with [MATRIX] for [SECONDS] seconds',
                        arguments: {
                            MATRIX: {
                                type: Scratch.ArgumentType.MATRIX,
                                defaultValue: '1111110101001000010001110'
                            },
                            SECONDS: {
                                type: Scratch.ArgumentType.NUMBER,
                                defaultValue: 2
                            }
                        }
                    },
                    {
                        opcode: 'animate',
                        blockType: Scratch.BlockType.COMMAND,
                        text: 'animate matrix with list [LIST] at fps [FPS]',
                        arguments: {
                            LIST: {
                                type: Scratch.ArgumentType.STRING,
                                defaultValue: '',
                                menu: 'lists'
                            },
                            FPS: {
                                type: Scratch.ArgumentType.NUMBER,
                                defaultValue: 5
                            }
                        }
                    },
                    {
                        opcode: 'clear',
                        blockType: Scratch.BlockType.COMMAND,
                        text: 'clear matrix',
                    },
                    '---',
                    {
                        opcode: 'current_matrix', // what the light matrix is currently showing
                        blockType: Scratch.BlockType.REPORTER,
                        text: 'current matrix',
                    },
                ],
                menus: {
                    ports: {
                        acceptReporters: false,
                        items: ['A', 'B', 'C', 'D', 'E','F']
                    },
                    units: {
                        acceptReporters: false,
                        items: ['degrees', 'secconds']
                    },
                    lists: {
                        acceptReporters: false,
                        items: 'get_lists' // I forget the code to put lists in a menu
                    }
                }
            }
        }

        get_lists() {return ['']}
        
    }
    Scratch.extensions.register(new RobotInventor());
})(Scratch);
