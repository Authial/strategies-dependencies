import passport from 'passport';
import OAuth2Strategy from 'passport-oauth2';

export { passport, OAuth2Strategy };
export type { Strategy, Profile, AuthenticateOptions } from 'passport';
export type {
  StrategyOptions,
  StrategyOptionsWithRequest,
  VerifyFunction,
  VerifyFunctionWithRequest,
} from 'passport-oauth2';
