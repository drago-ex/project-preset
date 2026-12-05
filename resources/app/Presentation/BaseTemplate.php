<?php declare(strict_types=1);

namespace App\Presentation;

use App\Core\Settings\Settings;
use Drago\Application\UI\ExtraTemplate;


abstract class BaseTemplate extends ExtraTemplate
{
	public string $lang;
	public Settings $settings;

	/** Description of the page for the meta tag; the layout uses the website description when it is not set. */
	public ?string $description = null;

	/** @var array<int|string, string> static pages of the front menu, slug => title (an all-digit slug is an int key) */
	public array $menuPages = [];

	/** @var array<string, string> titles of the custom roles by name (project-permission), for the user menu */
	public array $roleTitles = [];
}
