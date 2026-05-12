/*eslint-disable block-scoped-var, id-length, no-control-regex, no-magic-numbers, no-prototype-builtins, no-redeclare, no-shadow, no-var, sort-vars, default-case, jsdoc/require-param*/
import $protobuf from "protobufjs/minimal.js";

// Common aliases
const $Reader = $protobuf.Reader, $Writer = $protobuf.Writer, $util = $protobuf.util;

// Exported root namespace
const $root = $protobuf.roots["default"] || ($protobuf.roots["default"] = {});

export const pizza = $root.pizza = (() => {

    /**
     * Namespace pizza.
     * @exports pizza
     * @namespace
     */
    const pizza = {};

    pizza.PizzaOrder = (function() {

        /**
         * Properties of a PizzaOrder.
         * @memberof pizza
         * @interface IPizzaOrder
         * @property {string|null} [id] PizzaOrder id
         * @property {string|null} [pizzaId] PizzaOrder pizzaId
         * @property {string|null} [pizzaName] PizzaOrder pizzaName
         * @property {boolean|null} [isPremium] PizzaOrder isPremium
         * @property {string|null} [requestedAt] PizzaOrder requestedAt
         * @property {Array.<Uint8Array>} [$unknowns] Unknown fields preserved while decoding
         */

        /**
         * Constructs a new PizzaOrder.
         * @memberof pizza
         * @classdesc Represents a PizzaOrder.
         * @implements IPizzaOrder
         * @constructor
         * @param {pizza.IPizzaOrder=} [properties] Properties to set
         * @property {Array.<Uint8Array>} [$unknowns] Unknown fields preserved while decoding
         */
        function PizzaOrder(properties) {
            if (properties)
                for (let keys = Object.keys(properties), i = 0; i < keys.length; ++i)
                    if (properties[keys[i]] != null && keys[i] !== "__proto__")
                        this[keys[i]] = properties[keys[i]];
        }

        /**
         * PizzaOrder id.
         * @member {string} id
         * @memberof pizza.PizzaOrder
         * @instance
         */
        PizzaOrder.prototype.id = "";

        /**
         * PizzaOrder pizzaId.
         * @member {string} pizzaId
         * @memberof pizza.PizzaOrder
         * @instance
         */
        PizzaOrder.prototype.pizzaId = "";

        /**
         * PizzaOrder pizzaName.
         * @member {string} pizzaName
         * @memberof pizza.PizzaOrder
         * @instance
         */
        PizzaOrder.prototype.pizzaName = "";

        /**
         * PizzaOrder isPremium.
         * @member {boolean} isPremium
         * @memberof pizza.PizzaOrder
         * @instance
         */
        PizzaOrder.prototype.isPremium = false;

        /**
         * PizzaOrder requestedAt.
         * @member {string} requestedAt
         * @memberof pizza.PizzaOrder
         * @instance
         */
        PizzaOrder.prototype.requestedAt = "";

        /**
         * Creates a new PizzaOrder instance using the specified properties.
         * @function create
         * @memberof pizza.PizzaOrder
         * @static
         * @param {pizza.IPizzaOrder=} [properties] Properties to set
         * @returns {pizza.PizzaOrder} PizzaOrder instance
         */
        PizzaOrder.create = function create(properties) {
            return new PizzaOrder(properties);
        };

        /**
         * Encodes the specified PizzaOrder message. Does not implicitly {@link pizza.PizzaOrder.verify|verify} messages.
         * @function encode
         * @memberof pizza.PizzaOrder
         * @static
         * @param {pizza.IPizzaOrder} message PizzaOrder message or plain object to encode
         * @param {$protobuf.Writer} [writer] Writer to encode to
         * @returns {$protobuf.Writer} Writer
         */
        PizzaOrder.encode = function encode(message, writer) {
            if (!writer)
                writer = $Writer.create();
            if (message.id != null && Object.hasOwnProperty.call(message, "id"))
                writer.uint32(/* id 1, wireType 2 =*/10).string(message.id);
            if (message.pizzaId != null && Object.hasOwnProperty.call(message, "pizzaId"))
                writer.uint32(/* id 2, wireType 2 =*/18).string(message.pizzaId);
            if (message.pizzaName != null && Object.hasOwnProperty.call(message, "pizzaName"))
                writer.uint32(/* id 3, wireType 2 =*/26).string(message.pizzaName);
            if (message.isPremium != null && Object.hasOwnProperty.call(message, "isPremium"))
                writer.uint32(/* id 4, wireType 0 =*/32).bool(message.isPremium);
            if (message.requestedAt != null && Object.hasOwnProperty.call(message, "requestedAt"))
                writer.uint32(/* id 5, wireType 2 =*/42).string(message.requestedAt);
            if (message.$unknowns != null && Object.hasOwnProperty.call(message, "$unknowns"))
                for (let i = 0; i < message.$unknowns.length; ++i)
                    writer.raw(message.$unknowns[i]);
            return writer;
        };

        /**
         * Encodes the specified PizzaOrder message, length delimited. Does not implicitly {@link pizza.PizzaOrder.verify|verify} messages.
         * @function encodeDelimited
         * @memberof pizza.PizzaOrder
         * @static
         * @param {pizza.IPizzaOrder} message PizzaOrder message or plain object to encode
         * @param {$protobuf.Writer} [writer] Writer to encode to
         * @returns {$protobuf.Writer} Writer
         */
        PizzaOrder.encodeDelimited = function encodeDelimited(message, writer) {
            return this.encode(message, writer).ldelim();
        };

        /**
         * Decodes a PizzaOrder message from the specified reader or buffer.
         * @function decode
         * @memberof pizza.PizzaOrder
         * @static
         * @param {$protobuf.Reader|Uint8Array} reader Reader or buffer to decode from
         * @param {number} [length] Message length if known beforehand
         * @returns {pizza.PizzaOrder} PizzaOrder
         * @throws {Error} If the payload is not a reader or valid buffer
         * @throws {$protobuf.util.ProtocolError} If required fields are missing
         */
        PizzaOrder.decode = function decode(reader, length, _end, _depth, _target) {
            if (!(reader instanceof $Reader))
                reader = $Reader.create(reader);
            if (_depth === undefined)
                _depth = 0;
            if (_depth > $Reader.recursionLimit)
                throw Error("max depth exceeded");
            let end = length === undefined ? reader.len : reader.pos + length, message = _target || new $root.pizza.PizzaOrder(), value;
            while (reader.pos < end) {
                let start = reader.pos;
                let tag = reader.tag();
                if (tag === _end) {
                    _end = undefined;
                    break;
                }
                let wireType = tag & 7;
                switch (tag >>>= 3) {
                case 1: {
                        if (wireType !== 2)
                            break;
                        if ((value = reader.string()).length)
                            message.id = value;
                        else
                            delete message.id;
                        continue;
                    }
                case 2: {
                        if (wireType !== 2)
                            break;
                        if ((value = reader.string()).length)
                            message.pizzaId = value;
                        else
                            delete message.pizzaId;
                        continue;
                    }
                case 3: {
                        if (wireType !== 2)
                            break;
                        if ((value = reader.string()).length)
                            message.pizzaName = value;
                        else
                            delete message.pizzaName;
                        continue;
                    }
                case 4: {
                        if (wireType !== 0)
                            break;
                        if (value = reader.bool())
                            message.isPremium = value;
                        else
                            delete message.isPremium;
                        continue;
                    }
                case 5: {
                        if (wireType !== 2)
                            break;
                        if ((value = reader.string()).length)
                            message.requestedAt = value;
                        else
                            delete message.requestedAt;
                        continue;
                    }
                }
                reader.skipType(wireType, _depth, tag);
                $util.makeProp(message, "$unknowns", false);
                (message.$unknowns || (message.$unknowns = [])).push(reader.raw(start, reader.pos));
            }
            if (_end !== undefined)
                throw Error("missing end group");
            return message;
        };

        /**
         * Decodes a PizzaOrder message from the specified reader or buffer, length delimited.
         * @function decodeDelimited
         * @memberof pizza.PizzaOrder
         * @static
         * @param {$protobuf.Reader|Uint8Array} reader Reader or buffer to decode from
         * @returns {pizza.PizzaOrder} PizzaOrder
         * @throws {Error} If the payload is not a reader or valid buffer
         * @throws {$protobuf.util.ProtocolError} If required fields are missing
         */
        PizzaOrder.decodeDelimited = function decodeDelimited(reader) {
            if (!(reader instanceof $Reader))
                reader = new $Reader(reader);
            return this.decode(reader, reader.uint32());
        };

        /**
         * Verifies a PizzaOrder message.
         * @function verify
         * @memberof pizza.PizzaOrder
         * @static
         * @param {Object.<string,*>} message Plain object to verify
         * @returns {string|null} `null` if valid, otherwise the reason why it is not
         */
        PizzaOrder.verify = function verify(message, _depth) {
            if (typeof message !== "object" || message === null)
                return "object expected";
            if (_depth === undefined)
                _depth = 0;
            if (_depth > $util.recursionLimit)
                return "max depth exceeded";
            if (message.id != null && message.hasOwnProperty("id"))
                if (!$util.isString(message.id))
                    return "id: string expected";
            if (message.pizzaId != null && message.hasOwnProperty("pizzaId"))
                if (!$util.isString(message.pizzaId))
                    return "pizzaId: string expected";
            if (message.pizzaName != null && message.hasOwnProperty("pizzaName"))
                if (!$util.isString(message.pizzaName))
                    return "pizzaName: string expected";
            if (message.isPremium != null && message.hasOwnProperty("isPremium"))
                if (typeof message.isPremium !== "boolean")
                    return "isPremium: boolean expected";
            if (message.requestedAt != null && message.hasOwnProperty("requestedAt"))
                if (!$util.isString(message.requestedAt))
                    return "requestedAt: string expected";
            return null;
        };

        /**
         * Creates a PizzaOrder message from a plain object. Also converts values to their respective internal types.
         * @function fromObject
         * @memberof pizza.PizzaOrder
         * @static
         * @param {Object.<string,*>} object Plain object
         * @returns {pizza.PizzaOrder} PizzaOrder
         */
        PizzaOrder.fromObject = function fromObject(object, _depth) {
            if (object instanceof $root.pizza.PizzaOrder)
                return object;
            if (_depth === undefined)
                _depth = 0;
            if (_depth > $util.recursionLimit)
                throw Error("max depth exceeded");
            let message = new $root.pizza.PizzaOrder();
            if (object.id != null)
                if (typeof object.id !== "string" || object.id.length)
                    message.id = String(object.id);
            if (object.pizzaId != null)
                if (typeof object.pizzaId !== "string" || object.pizzaId.length)
                    message.pizzaId = String(object.pizzaId);
            if (object.pizzaName != null)
                if (typeof object.pizzaName !== "string" || object.pizzaName.length)
                    message.pizzaName = String(object.pizzaName);
            if (object.isPremium != null)
                if (object.isPremium)
                    message.isPremium = Boolean(object.isPremium);
            if (object.requestedAt != null)
                if (typeof object.requestedAt !== "string" || object.requestedAt.length)
                    message.requestedAt = String(object.requestedAt);
            return message;
        };

        /**
         * Creates a plain object from a PizzaOrder message. Also converts values to other types if specified.
         * @function toObject
         * @memberof pizza.PizzaOrder
         * @static
         * @param {pizza.PizzaOrder} message PizzaOrder
         * @param {$protobuf.IConversionOptions} [options] Conversion options
         * @returns {Object.<string,*>} Plain object
         */
        PizzaOrder.toObject = function toObject(message, options) {
            if (!options)
                options = {};
            let object = {};
            if (options.defaults) {
                object.id = "";
                object.pizzaId = "";
                object.pizzaName = "";
                object.isPremium = false;
                object.requestedAt = "";
            }
            if (message.id != null && message.hasOwnProperty("id"))
                object.id = message.id;
            if (message.pizzaId != null && message.hasOwnProperty("pizzaId"))
                object.pizzaId = message.pizzaId;
            if (message.pizzaName != null && message.hasOwnProperty("pizzaName"))
                object.pizzaName = message.pizzaName;
            if (message.isPremium != null && message.hasOwnProperty("isPremium"))
                object.isPremium = message.isPremium;
            if (message.requestedAt != null && message.hasOwnProperty("requestedAt"))
                object.requestedAt = message.requestedAt;
            return object;
        };

        /**
         * Converts this PizzaOrder to JSON.
         * @function toJSON
         * @memberof pizza.PizzaOrder
         * @instance
         * @returns {Object.<string,*>} JSON object
         */
        PizzaOrder.prototype.toJSON = function toJSON() {
            return this.constructor.toObject(this, $protobuf.util.toJSONOptions);
        };

        /**
         * Gets the type url for PizzaOrder
         * @function getTypeUrl
         * @memberof pizza.PizzaOrder
         * @static
         * @param {string} [prefix] Custom type url prefix, defaults to `"type.googleapis.com"`
         * @returns {string} The type url
         */
        PizzaOrder.getTypeUrl = function getTypeUrl(prefix) {
            if (prefix === undefined)
                prefix = "type.googleapis.com";
            return prefix + "/pizza.PizzaOrder";
        };

        return PizzaOrder;
    })();

    pizza.ProcessedOrder = (function() {

        /**
         * Properties of a ProcessedOrder.
         * @memberof pizza
         * @interface IProcessedOrder
         * @property {string|null} [id] ProcessedOrder id
         * @property {string|null} [pizzaId] ProcessedOrder pizzaId
         * @property {string|null} [pizzaName] ProcessedOrder pizzaName
         * @property {boolean|null} [isPremium] ProcessedOrder isPremium
         * @property {string|null} [requestedAt] ProcessedOrder requestedAt
         * @property {string|null} [cookedAt] ProcessedOrder cookedAt
         * @property {string|null} [status] ProcessedOrder status
         * @property {Array.<Uint8Array>} [$unknowns] Unknown fields preserved while decoding
         */

        /**
         * Constructs a new ProcessedOrder.
         * @memberof pizza
         * @classdesc Represents a ProcessedOrder.
         * @implements IProcessedOrder
         * @constructor
         * @param {pizza.IProcessedOrder=} [properties] Properties to set
         * @property {Array.<Uint8Array>} [$unknowns] Unknown fields preserved while decoding
         */
        function ProcessedOrder(properties) {
            if (properties)
                for (let keys = Object.keys(properties), i = 0; i < keys.length; ++i)
                    if (properties[keys[i]] != null && keys[i] !== "__proto__")
                        this[keys[i]] = properties[keys[i]];
        }

        /**
         * ProcessedOrder id.
         * @member {string} id
         * @memberof pizza.ProcessedOrder
         * @instance
         */
        ProcessedOrder.prototype.id = "";

        /**
         * ProcessedOrder pizzaId.
         * @member {string} pizzaId
         * @memberof pizza.ProcessedOrder
         * @instance
         */
        ProcessedOrder.prototype.pizzaId = "";

        /**
         * ProcessedOrder pizzaName.
         * @member {string} pizzaName
         * @memberof pizza.ProcessedOrder
         * @instance
         */
        ProcessedOrder.prototype.pizzaName = "";

        /**
         * ProcessedOrder isPremium.
         * @member {boolean} isPremium
         * @memberof pizza.ProcessedOrder
         * @instance
         */
        ProcessedOrder.prototype.isPremium = false;

        /**
         * ProcessedOrder requestedAt.
         * @member {string} requestedAt
         * @memberof pizza.ProcessedOrder
         * @instance
         */
        ProcessedOrder.prototype.requestedAt = "";

        /**
         * ProcessedOrder cookedAt.
         * @member {string} cookedAt
         * @memberof pizza.ProcessedOrder
         * @instance
         */
        ProcessedOrder.prototype.cookedAt = "";

        /**
         * ProcessedOrder status.
         * @member {string} status
         * @memberof pizza.ProcessedOrder
         * @instance
         */
        ProcessedOrder.prototype.status = "";

        /**
         * Creates a new ProcessedOrder instance using the specified properties.
         * @function create
         * @memberof pizza.ProcessedOrder
         * @static
         * @param {pizza.IProcessedOrder=} [properties] Properties to set
         * @returns {pizza.ProcessedOrder} ProcessedOrder instance
         */
        ProcessedOrder.create = function create(properties) {
            return new ProcessedOrder(properties);
        };

        /**
         * Encodes the specified ProcessedOrder message. Does not implicitly {@link pizza.ProcessedOrder.verify|verify} messages.
         * @function encode
         * @memberof pizza.ProcessedOrder
         * @static
         * @param {pizza.IProcessedOrder} message ProcessedOrder message or plain object to encode
         * @param {$protobuf.Writer} [writer] Writer to encode to
         * @returns {$protobuf.Writer} Writer
         */
        ProcessedOrder.encode = function encode(message, writer) {
            if (!writer)
                writer = $Writer.create();
            if (message.id != null && Object.hasOwnProperty.call(message, "id"))
                writer.uint32(/* id 1, wireType 2 =*/10).string(message.id);
            if (message.pizzaId != null && Object.hasOwnProperty.call(message, "pizzaId"))
                writer.uint32(/* id 2, wireType 2 =*/18).string(message.pizzaId);
            if (message.pizzaName != null && Object.hasOwnProperty.call(message, "pizzaName"))
                writer.uint32(/* id 3, wireType 2 =*/26).string(message.pizzaName);
            if (message.isPremium != null && Object.hasOwnProperty.call(message, "isPremium"))
                writer.uint32(/* id 4, wireType 0 =*/32).bool(message.isPremium);
            if (message.requestedAt != null && Object.hasOwnProperty.call(message, "requestedAt"))
                writer.uint32(/* id 5, wireType 2 =*/42).string(message.requestedAt);
            if (message.cookedAt != null && Object.hasOwnProperty.call(message, "cookedAt"))
                writer.uint32(/* id 6, wireType 2 =*/50).string(message.cookedAt);
            if (message.status != null && Object.hasOwnProperty.call(message, "status"))
                writer.uint32(/* id 7, wireType 2 =*/58).string(message.status);
            if (message.$unknowns != null && Object.hasOwnProperty.call(message, "$unknowns"))
                for (let i = 0; i < message.$unknowns.length; ++i)
                    writer.raw(message.$unknowns[i]);
            return writer;
        };

        /**
         * Encodes the specified ProcessedOrder message, length delimited. Does not implicitly {@link pizza.ProcessedOrder.verify|verify} messages.
         * @function encodeDelimited
         * @memberof pizza.ProcessedOrder
         * @static
         * @param {pizza.IProcessedOrder} message ProcessedOrder message or plain object to encode
         * @param {$protobuf.Writer} [writer] Writer to encode to
         * @returns {$protobuf.Writer} Writer
         */
        ProcessedOrder.encodeDelimited = function encodeDelimited(message, writer) {
            return this.encode(message, writer).ldelim();
        };

        /**
         * Decodes a ProcessedOrder message from the specified reader or buffer.
         * @function decode
         * @memberof pizza.ProcessedOrder
         * @static
         * @param {$protobuf.Reader|Uint8Array} reader Reader or buffer to decode from
         * @param {number} [length] Message length if known beforehand
         * @returns {pizza.ProcessedOrder} ProcessedOrder
         * @throws {Error} If the payload is not a reader or valid buffer
         * @throws {$protobuf.util.ProtocolError} If required fields are missing
         */
        ProcessedOrder.decode = function decode(reader, length, _end, _depth, _target) {
            if (!(reader instanceof $Reader))
                reader = $Reader.create(reader);
            if (_depth === undefined)
                _depth = 0;
            if (_depth > $Reader.recursionLimit)
                throw Error("max depth exceeded");
            let end = length === undefined ? reader.len : reader.pos + length, message = _target || new $root.pizza.ProcessedOrder(), value;
            while (reader.pos < end) {
                let start = reader.pos;
                let tag = reader.tag();
                if (tag === _end) {
                    _end = undefined;
                    break;
                }
                let wireType = tag & 7;
                switch (tag >>>= 3) {
                case 1: {
                        if (wireType !== 2)
                            break;
                        if ((value = reader.string()).length)
                            message.id = value;
                        else
                            delete message.id;
                        continue;
                    }
                case 2: {
                        if (wireType !== 2)
                            break;
                        if ((value = reader.string()).length)
                            message.pizzaId = value;
                        else
                            delete message.pizzaId;
                        continue;
                    }
                case 3: {
                        if (wireType !== 2)
                            break;
                        if ((value = reader.string()).length)
                            message.pizzaName = value;
                        else
                            delete message.pizzaName;
                        continue;
                    }
                case 4: {
                        if (wireType !== 0)
                            break;
                        if (value = reader.bool())
                            message.isPremium = value;
                        else
                            delete message.isPremium;
                        continue;
                    }
                case 5: {
                        if (wireType !== 2)
                            break;
                        if ((value = reader.string()).length)
                            message.requestedAt = value;
                        else
                            delete message.requestedAt;
                        continue;
                    }
                case 6: {
                        if (wireType !== 2)
                            break;
                        if ((value = reader.string()).length)
                            message.cookedAt = value;
                        else
                            delete message.cookedAt;
                        continue;
                    }
                case 7: {
                        if (wireType !== 2)
                            break;
                        if ((value = reader.string()).length)
                            message.status = value;
                        else
                            delete message.status;
                        continue;
                    }
                }
                reader.skipType(wireType, _depth, tag);
                $util.makeProp(message, "$unknowns", false);
                (message.$unknowns || (message.$unknowns = [])).push(reader.raw(start, reader.pos));
            }
            if (_end !== undefined)
                throw Error("missing end group");
            return message;
        };

        /**
         * Decodes a ProcessedOrder message from the specified reader or buffer, length delimited.
         * @function decodeDelimited
         * @memberof pizza.ProcessedOrder
         * @static
         * @param {$protobuf.Reader|Uint8Array} reader Reader or buffer to decode from
         * @returns {pizza.ProcessedOrder} ProcessedOrder
         * @throws {Error} If the payload is not a reader or valid buffer
         * @throws {$protobuf.util.ProtocolError} If required fields are missing
         */
        ProcessedOrder.decodeDelimited = function decodeDelimited(reader) {
            if (!(reader instanceof $Reader))
                reader = new $Reader(reader);
            return this.decode(reader, reader.uint32());
        };

        /**
         * Verifies a ProcessedOrder message.
         * @function verify
         * @memberof pizza.ProcessedOrder
         * @static
         * @param {Object.<string,*>} message Plain object to verify
         * @returns {string|null} `null` if valid, otherwise the reason why it is not
         */
        ProcessedOrder.verify = function verify(message, _depth) {
            if (typeof message !== "object" || message === null)
                return "object expected";
            if (_depth === undefined)
                _depth = 0;
            if (_depth > $util.recursionLimit)
                return "max depth exceeded";
            if (message.id != null && message.hasOwnProperty("id"))
                if (!$util.isString(message.id))
                    return "id: string expected";
            if (message.pizzaId != null && message.hasOwnProperty("pizzaId"))
                if (!$util.isString(message.pizzaId))
                    return "pizzaId: string expected";
            if (message.pizzaName != null && message.hasOwnProperty("pizzaName"))
                if (!$util.isString(message.pizzaName))
                    return "pizzaName: string expected";
            if (message.isPremium != null && message.hasOwnProperty("isPremium"))
                if (typeof message.isPremium !== "boolean")
                    return "isPremium: boolean expected";
            if (message.requestedAt != null && message.hasOwnProperty("requestedAt"))
                if (!$util.isString(message.requestedAt))
                    return "requestedAt: string expected";
            if (message.cookedAt != null && message.hasOwnProperty("cookedAt"))
                if (!$util.isString(message.cookedAt))
                    return "cookedAt: string expected";
            if (message.status != null && message.hasOwnProperty("status"))
                if (!$util.isString(message.status))
                    return "status: string expected";
            return null;
        };

        /**
         * Creates a ProcessedOrder message from a plain object. Also converts values to their respective internal types.
         * @function fromObject
         * @memberof pizza.ProcessedOrder
         * @static
         * @param {Object.<string,*>} object Plain object
         * @returns {pizza.ProcessedOrder} ProcessedOrder
         */
        ProcessedOrder.fromObject = function fromObject(object, _depth) {
            if (object instanceof $root.pizza.ProcessedOrder)
                return object;
            if (_depth === undefined)
                _depth = 0;
            if (_depth > $util.recursionLimit)
                throw Error("max depth exceeded");
            let message = new $root.pizza.ProcessedOrder();
            if (object.id != null)
                if (typeof object.id !== "string" || object.id.length)
                    message.id = String(object.id);
            if (object.pizzaId != null)
                if (typeof object.pizzaId !== "string" || object.pizzaId.length)
                    message.pizzaId = String(object.pizzaId);
            if (object.pizzaName != null)
                if (typeof object.pizzaName !== "string" || object.pizzaName.length)
                    message.pizzaName = String(object.pizzaName);
            if (object.isPremium != null)
                if (object.isPremium)
                    message.isPremium = Boolean(object.isPremium);
            if (object.requestedAt != null)
                if (typeof object.requestedAt !== "string" || object.requestedAt.length)
                    message.requestedAt = String(object.requestedAt);
            if (object.cookedAt != null)
                if (typeof object.cookedAt !== "string" || object.cookedAt.length)
                    message.cookedAt = String(object.cookedAt);
            if (object.status != null)
                if (typeof object.status !== "string" || object.status.length)
                    message.status = String(object.status);
            return message;
        };

        /**
         * Creates a plain object from a ProcessedOrder message. Also converts values to other types if specified.
         * @function toObject
         * @memberof pizza.ProcessedOrder
         * @static
         * @param {pizza.ProcessedOrder} message ProcessedOrder
         * @param {$protobuf.IConversionOptions} [options] Conversion options
         * @returns {Object.<string,*>} Plain object
         */
        ProcessedOrder.toObject = function toObject(message, options) {
            if (!options)
                options = {};
            let object = {};
            if (options.defaults) {
                object.id = "";
                object.pizzaId = "";
                object.pizzaName = "";
                object.isPremium = false;
                object.requestedAt = "";
                object.cookedAt = "";
                object.status = "";
            }
            if (message.id != null && message.hasOwnProperty("id"))
                object.id = message.id;
            if (message.pizzaId != null && message.hasOwnProperty("pizzaId"))
                object.pizzaId = message.pizzaId;
            if (message.pizzaName != null && message.hasOwnProperty("pizzaName"))
                object.pizzaName = message.pizzaName;
            if (message.isPremium != null && message.hasOwnProperty("isPremium"))
                object.isPremium = message.isPremium;
            if (message.requestedAt != null && message.hasOwnProperty("requestedAt"))
                object.requestedAt = message.requestedAt;
            if (message.cookedAt != null && message.hasOwnProperty("cookedAt"))
                object.cookedAt = message.cookedAt;
            if (message.status != null && message.hasOwnProperty("status"))
                object.status = message.status;
            return object;
        };

        /**
         * Converts this ProcessedOrder to JSON.
         * @function toJSON
         * @memberof pizza.ProcessedOrder
         * @instance
         * @returns {Object.<string,*>} JSON object
         */
        ProcessedOrder.prototype.toJSON = function toJSON() {
            return this.constructor.toObject(this, $protobuf.util.toJSONOptions);
        };

        /**
         * Gets the type url for ProcessedOrder
         * @function getTypeUrl
         * @memberof pizza.ProcessedOrder
         * @static
         * @param {string} [prefix] Custom type url prefix, defaults to `"type.googleapis.com"`
         * @returns {string} The type url
         */
        ProcessedOrder.getTypeUrl = function getTypeUrl(prefix) {
            if (prefix === undefined)
                prefix = "type.googleapis.com";
            return prefix + "/pizza.ProcessedOrder";
        };

        return ProcessedOrder;
    })();

    return pizza;
})();

export {
  $root as default
};
