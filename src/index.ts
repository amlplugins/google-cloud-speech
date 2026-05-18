/**
 * @amlplugins/google-cloud-speech
 *
 * Thin namespaced re-export of the native @google-cloud/speech SDK.
 *
 * Symmetry rule (.claude/rules/definitions/ageni.md): every @amlplugins/google-*
 * package shares this shape — a single root index re-exporting the wrapped
 * vendor SDK with zero domain modeling on top.
 *
 * Speech-to-Text.
 */

import * as _sdk from "@google-cloud/speech";
export * from "@google-cloud/speech";
export { _sdk as sdk };
export default _sdk;
