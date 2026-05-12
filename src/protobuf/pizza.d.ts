import * as $protobuf from "protobufjs";
import Long = require("long");
/** Namespace pizza. */
export namespace pizza {

    /** Properties of a PizzaOrder. */
    interface IPizzaOrder {

        /** PizzaOrder id */
        id?: (string|null);

        /** PizzaOrder pizzaId */
        pizzaId?: (string|null);

        /** PizzaOrder pizzaName */
        pizzaName?: (string|null);

        /** PizzaOrder isPremium */
        isPremium?: (boolean|null);

        /** PizzaOrder requestedAt */
        requestedAt?: (string|null);

        /** Unknown fields preserved while decoding */
        $unknowns?: Uint8Array[];
    }

    /** Represents a PizzaOrder. */
    class PizzaOrder implements IPizzaOrder {

        /**
         * Constructs a new PizzaOrder.
         * @param [properties] Properties to set
         */
        constructor(properties?: pizza.IPizzaOrder);

        /** Unknown fields preserved while decoding */
        public $unknowns?: Uint8Array[];

        /** PizzaOrder id. */
        public id: string;

        /** PizzaOrder pizzaId. */
        public pizzaId: string;

        /** PizzaOrder pizzaName. */
        public pizzaName: string;

        /** PizzaOrder isPremium. */
        public isPremium: boolean;

        /** PizzaOrder requestedAt. */
        public requestedAt: string;

        /**
         * Creates a new PizzaOrder instance using the specified properties.
         * @param [properties] Properties to set
         * @returns PizzaOrder instance
         */
        public static create(properties?: pizza.IPizzaOrder): pizza.PizzaOrder;

        /**
         * Encodes the specified PizzaOrder message. Does not implicitly {@link pizza.PizzaOrder.verify|verify} messages.
         * @param message PizzaOrder message or plain object to encode
         * @param [writer] Writer to encode to
         * @returns Writer
         */
        public static encode(message: pizza.IPizzaOrder, writer?: $protobuf.Writer): $protobuf.Writer;

        /**
         * Encodes the specified PizzaOrder message, length delimited. Does not implicitly {@link pizza.PizzaOrder.verify|verify} messages.
         * @param message PizzaOrder message or plain object to encode
         * @param [writer] Writer to encode to
         * @returns Writer
         */
        public static encodeDelimited(message: pizza.IPizzaOrder, writer?: $protobuf.Writer): $protobuf.Writer;

        /**
         * Decodes a PizzaOrder message from the specified reader or buffer.
         * @param reader Reader or buffer to decode from
         * @param [length] Message length if known beforehand
         * @returns PizzaOrder
         * @throws {Error} If the payload is not a reader or valid buffer
         * @throws {$protobuf.util.ProtocolError} If required fields are missing
         */
        public static decode(reader: ($protobuf.Reader|Uint8Array), length?: number): pizza.PizzaOrder;

        /**
         * Decodes a PizzaOrder message from the specified reader or buffer, length delimited.
         * @param reader Reader or buffer to decode from
         * @returns PizzaOrder
         * @throws {Error} If the payload is not a reader or valid buffer
         * @throws {$protobuf.util.ProtocolError} If required fields are missing
         */
        public static decodeDelimited(reader: ($protobuf.Reader|Uint8Array)): pizza.PizzaOrder;

        /**
         * Verifies a PizzaOrder message.
         * @param message Plain object to verify
         * @returns `null` if valid, otherwise the reason why it is not
         */
        public static verify(message: { [k: string]: any }): (string|null);

        /**
         * Creates a PizzaOrder message from a plain object. Also converts values to their respective internal types.
         * @param object Plain object
         * @returns PizzaOrder
         */
        public static fromObject(object: { [k: string]: any }): pizza.PizzaOrder;

        /**
         * Creates a plain object from a PizzaOrder message. Also converts values to other types if specified.
         * @param message PizzaOrder
         * @param [options] Conversion options
         * @returns Plain object
         */
        public static toObject(message: pizza.PizzaOrder, options?: $protobuf.IConversionOptions): { [k: string]: any };

        /**
         * Converts this PizzaOrder to JSON.
         * @returns JSON object
         */
        public toJSON(): { [k: string]: any };

        /**
         * Gets the type url for PizzaOrder
         * @param [prefix] Custom type url prefix, defaults to `"type.googleapis.com"`
         * @returns The type url
         */
        public static getTypeUrl(prefix?: string): string;
    }

    /** Properties of a ProcessedOrder. */
    interface IProcessedOrder {

        /** ProcessedOrder id */
        id?: (string|null);

        /** ProcessedOrder pizzaId */
        pizzaId?: (string|null);

        /** ProcessedOrder pizzaName */
        pizzaName?: (string|null);

        /** ProcessedOrder isPremium */
        isPremium?: (boolean|null);

        /** ProcessedOrder requestedAt */
        requestedAt?: (string|null);

        /** ProcessedOrder cookedAt */
        cookedAt?: (string|null);

        /** ProcessedOrder status */
        status?: (string|null);

        /** Unknown fields preserved while decoding */
        $unknowns?: Uint8Array[];
    }

    /** Represents a ProcessedOrder. */
    class ProcessedOrder implements IProcessedOrder {

        /**
         * Constructs a new ProcessedOrder.
         * @param [properties] Properties to set
         */
        constructor(properties?: pizza.IProcessedOrder);

        /** Unknown fields preserved while decoding */
        public $unknowns?: Uint8Array[];

        /** ProcessedOrder id. */
        public id: string;

        /** ProcessedOrder pizzaId. */
        public pizzaId: string;

        /** ProcessedOrder pizzaName. */
        public pizzaName: string;

        /** ProcessedOrder isPremium. */
        public isPremium: boolean;

        /** ProcessedOrder requestedAt. */
        public requestedAt: string;

        /** ProcessedOrder cookedAt. */
        public cookedAt: string;

        /** ProcessedOrder status. */
        public status: string;

        /**
         * Creates a new ProcessedOrder instance using the specified properties.
         * @param [properties] Properties to set
         * @returns ProcessedOrder instance
         */
        public static create(properties?: pizza.IProcessedOrder): pizza.ProcessedOrder;

        /**
         * Encodes the specified ProcessedOrder message. Does not implicitly {@link pizza.ProcessedOrder.verify|verify} messages.
         * @param message ProcessedOrder message or plain object to encode
         * @param [writer] Writer to encode to
         * @returns Writer
         */
        public static encode(message: pizza.IProcessedOrder, writer?: $protobuf.Writer): $protobuf.Writer;

        /**
         * Encodes the specified ProcessedOrder message, length delimited. Does not implicitly {@link pizza.ProcessedOrder.verify|verify} messages.
         * @param message ProcessedOrder message or plain object to encode
         * @param [writer] Writer to encode to
         * @returns Writer
         */
        public static encodeDelimited(message: pizza.IProcessedOrder, writer?: $protobuf.Writer): $protobuf.Writer;

        /**
         * Decodes a ProcessedOrder message from the specified reader or buffer.
         * @param reader Reader or buffer to decode from
         * @param [length] Message length if known beforehand
         * @returns ProcessedOrder
         * @throws {Error} If the payload is not a reader or valid buffer
         * @throws {$protobuf.util.ProtocolError} If required fields are missing
         */
        public static decode(reader: ($protobuf.Reader|Uint8Array), length?: number): pizza.ProcessedOrder;

        /**
         * Decodes a ProcessedOrder message from the specified reader or buffer, length delimited.
         * @param reader Reader or buffer to decode from
         * @returns ProcessedOrder
         * @throws {Error} If the payload is not a reader or valid buffer
         * @throws {$protobuf.util.ProtocolError} If required fields are missing
         */
        public static decodeDelimited(reader: ($protobuf.Reader|Uint8Array)): pizza.ProcessedOrder;

        /**
         * Verifies a ProcessedOrder message.
         * @param message Plain object to verify
         * @returns `null` if valid, otherwise the reason why it is not
         */
        public static verify(message: { [k: string]: any }): (string|null);

        /**
         * Creates a ProcessedOrder message from a plain object. Also converts values to their respective internal types.
         * @param object Plain object
         * @returns ProcessedOrder
         */
        public static fromObject(object: { [k: string]: any }): pizza.ProcessedOrder;

        /**
         * Creates a plain object from a ProcessedOrder message. Also converts values to other types if specified.
         * @param message ProcessedOrder
         * @param [options] Conversion options
         * @returns Plain object
         */
        public static toObject(message: pizza.ProcessedOrder, options?: $protobuf.IConversionOptions): { [k: string]: any };

        /**
         * Converts this ProcessedOrder to JSON.
         * @returns JSON object
         */
        public toJSON(): { [k: string]: any };

        /**
         * Gets the type url for ProcessedOrder
         * @param [prefix] Custom type url prefix, defaults to `"type.googleapis.com"`
         * @returns The type url
         */
        public static getTypeUrl(prefix?: string): string;
    }
}
